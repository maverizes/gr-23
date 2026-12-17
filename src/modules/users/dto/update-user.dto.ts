import { PartialType } from '@nestjs/mapped-types';
import { IsEnum, ValidateIf } from 'class-validator';
import { Role } from '../entities/user.entity.js';
import { CreateUserDto } from './create-user.dto.js';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ValidateIf((dto: UpdateUserDto) => dto.role !== undefined)
  @IsEnum(Role)
  role?: Role;
}
