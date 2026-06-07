import { IsString, IsEmail, IsNumber, MinLength, IsNotEmpty, IsOptional } from 'class-validator';
import { Type } from 'class-transformer'; 

export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: 'User first name is required' })
  firstName: string;

  @IsString()
  @IsNotEmpty({ message: 'User last name is required' })
  lastName: string;

  @IsNumber()
  @IsNotEmpty({ message: 'User age is required' })
  @Type(() => Number)
  age: number;

  @IsEmail({}, { message: 'User email is required' })
  email: string;

  @IsString()
  @MinLength(6, { message: 'User password must be at least 6 characters long' })
  password: string;

  @IsString()
  @IsOptional() 
  avatar?: string;
}