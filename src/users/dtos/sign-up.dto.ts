import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsNumber,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class SignUpDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Password1', minLength: 8, description: 'Min 8 chars, alphanumeric' })
  @IsString()
  @MinLength(8)
  @Matches(/^[a-zA-Z0-9]+$/, { message: 'Password must be alphanumeric' })
  password: string;

  @ApiProperty({ example: 'Ahmed Mohamed' })
  @IsString()
  fullName: string;

  @ApiProperty({ example: 25, minimum: 16, maximum: 60 })
  @IsNumber()
  @Min(16)
  @Max(60)
  age: number;

  @ApiProperty({ example: '01012345678', description: '11 digits starting with 01' })
  @IsString()
  @MaxLength(11)
  @Matches(/^01\d{9}$/, { message: 'Mobile number must be 11 digits starting with 01' })
  mobileNumber: string;

  @ApiProperty({ enum: ['admin', 'normal'], default: 'normal' })
  @IsEnum(['admin', 'normal'])
  role: string;
}
