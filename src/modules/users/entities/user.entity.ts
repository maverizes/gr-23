import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export enum Role {
  User = 'user',
  Admin = 'admin',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn() id: number;
  @Column({ unique: true }) email: string;
  // select: false - the hash is never loaded unless a query asks for it
  @Column({ select: false }) passwordHash?: string;
  @Column({ type: 'enum', enum: Role, default: Role.User }) role: Role;
}
