import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './entities/user.entity.js';

const PG_UNIQUE_VIOLATION = '23505';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly usersRepo: Repository<User>,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async create({ email, password }: CreateUserDto): Promise<User> {
    const passwordHash = await this.passwordHasher.hash(password);
    const { id } = await this.save(
      this.usersRepo.create({ email, passwordHash }),
    );
    return this.findOne(id);
  }

  findAll(): Promise<User[]> {
    return this.usersRepo.find();
  }

  findById(id: number): Promise<User | null> {
    return this.usersRepo.findOneBy({ id });
  }

  async findOne(id: number): Promise<User> {
    const user = await this.findById(id);
    if (!user) throw new NotFoundException(`User with id ${id} not found`);
    return user;
  }

  async update(
    id: number,
    { email, password, role }: UpdateUserDto,
  ): Promise<User> {
    const user = await this.findOne(id);
    if (email) user.email = email;
    if (role) user.role = role;
    if (password) user.passwordHash = await this.passwordHasher.hash(password);
    await this.save(user);
    return this.findOne(id);
  }

  async remove(id: number): Promise<User> {
    const user = await this.findOne(id);
    await this.usersRepo.delete(id);
    return user;
  }

  /** The user, or null when the email or the password is wrong. */
  async verifyCredentials(
    email: string,
    password: string,
  ): Promise<User | null> {
    const found = await this.usersRepo.findOne({
      where: { email },
      select: { id: true, passwordHash: true },
    });
    // Runs even without a user, so timing doesn't reveal which emails exist.
    const valid = await this.passwordHasher.verify(
      password,
      found?.passwordHash,
    );
    return valid && found ? this.findById(found.id) : null;
  }

  private async save(user: User): Promise<User> {
    try {
      return await this.usersRepo.save(user);
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        error.driverError?.code === PG_UNIQUE_VIOLATION
      ) {
        throw new ConflictException('Email is already registered');
      }
      throw error;
    }
  }
}
