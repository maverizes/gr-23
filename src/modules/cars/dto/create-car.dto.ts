import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateCarDto {
    @IsString() @IsNotEmpty() brand: string;
    @IsString() @IsNotEmpty() model: string;
    @IsNumber() @IsNotEmpty() price: number;
}