import 'dotenv/config';
import type { INestApplication } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { Test } from '@nestjs/testing';
import pg from 'pg';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { Role, User } from '../src/modules/users/entities/user.entity.js';

// Needs the Postgres server from .env; runs in its own temporary database.
const testDb = `gr23_e2e_${process.pid}`;

async function runOnServer(sql: string) {
  const client = new pg.Client({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: 'postgres',
  });
  await client.connect();
  try {
    await client.query(sql);
  } finally {
    await client.end();
  }
}

describe('Guards (e2e)', () => {
  let app: INestApplication;
  const credentials = { email: 'ali@example.com', password: 'password123' };
  const car = { brand: 'Chevrolet', model: 'Cobalt', price: 13000 };
  let token: string;

  const http = () => request(app.getHttpServer());
  const setRole = (role: Role) =>
    app
      .get(DataSource)
      .getRepository(User)
      .update({ email: credentials.email }, { role });

  beforeAll(async () => {
    await runOnServer(`CREATE DATABASE ${testDb}`);
    process.env.DB_NAME = testDb;
    process.env.JWT_SECRET = 'e2e-secret-that-is-at-least-32-bytes';
    const { AppModule } = await import('../src/app.js');
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .compile();
    app = moduleRef.createNestApplication();
    await app.init();

    await http()
      .post('/auth/register')
      .send({ ...credentials, role: 'admin' })
      .expect(201)
      .expect({ id: 1, email: credentials.email, role: 'user' });
    const login = await http().post('/auth/login').send(credentials).expect(200);
    token = login.body.accessToken;
  });

  afterAll(async () => {
    await app?.close();
    await runOnServer(`DROP DATABASE IF EXISTS ${testDb}`);
  });

  beforeEach(() => setRole(Role.User));

  it('rejects bad sign-ups and sign-ins', async () => {
    await http().post('/auth/register').send(credentials).expect(409);
    await http().post('/auth/register').send({ email: 'x' }).expect(400);
    await http()
      .post('/auth/login')
      .send({ ...credentials, password: 'wrong-password' })
      .expect(401);
    await http()
      .post('/auth/login')
      .send({ ...credentials, email: 'nobody@example.com' })
      .expect(401);
  });

  it('returns the current user without the password hash', async () => {
    await http().get('/auth/me').expect(401);
    await http().get('/auth/me').auth('forged', { type: 'bearer' }).expect(401);
    await http()
      .get('/auth/me')
      .auth(token, { type: 'bearer' })
      .expect(200)
      .expect({ id: 1, email: credentials.email, role: 'user' });
  });

  it.each(['/cars', '/products'])('leaves GET %s public', async (path) => {
    await http().get(path).expect(200);
  });

  it.each(['/cars', '/products'])('lets only admins write to %s', async (path) => {
    await http().post(path).send(car).expect(401);
    await http().post(path).auth(token, { type: 'bearer' }).send(car).expect(403);
    await setRole(Role.Admin); // same token: the role is read on every request
    await http().post(path).auth(token, { type: 'bearer' }).send(car).expect(201);
  });

  it('lets only admins manage users', async () => {
    await http().get('/users').expect(401);
    await http().get('/users').auth(token, { type: 'bearer' }).expect(403);
    await setRole(Role.Admin);
    await http()
      .get('/users')
      .auth(token, { type: 'bearer' })
      .expect(200)
      .expect([{ id: 1, email: credentials.email, role: 'admin' }]);
    await http()
      .patch('/users/1')
      .auth(token, { type: 'bearer' })
      .send({ password: 'new-password-1' })
      .expect(200)
      .expect({ id: 1, email: credentials.email, role: 'admin' });
    await http()
      .post('/auth/login')
      .send({ ...credentials, password: 'new-password-1' })
      .expect(200);
  });
});
