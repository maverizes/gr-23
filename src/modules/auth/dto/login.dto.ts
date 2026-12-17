import { PickType } from '@nestjs/mapped-types';
import { IsNotEmpty, IsString } from 'class-validator';
import { CreateUserDto } from '../../users/dto/create-user.dto.js';

export class LoginDto extends PickType(CreateUserDto, ['email']) {
  @IsString()
  @IsNotEmpty()
  password: string;
}
