
// user/dto/update-user.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { IsNotEmpty, IsString, IsOptional, IsNumber, IsDateString, IsIn, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';


export class UpdateUserDto extends PartialType(CreateUserDto) {
	@ApiProperty({ description: 'Email of the user' })
	@IsNotEmpty()
	@IsString()
	email: string;

	@ApiProperty({ description: 'First name of the user' })
	@IsNotEmpty()
	@IsString()
	firstName: string;

	@ApiProperty({ description: 'Last name of the user' })
	@IsNotEmpty()
	@IsString()
	lastName: string;

	@ApiProperty({ description: 'Email of the user' })
	@IsNotEmpty()
	@IsString()
	username: string;

	@ApiProperty({ description: 'Password of the user' })
	@IsNotEmpty()
	@IsString()
	password: string;

	@ApiProperty({ description: 'Role of the user' })
	@IsOptional()
	@IsBoolean()
	isActive: boolean;
}