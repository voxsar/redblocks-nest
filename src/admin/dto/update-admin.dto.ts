
// admin/dto/update-admin.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateAdminDto } from './create-admin.dto';
import { IsNotEmpty, IsString, IsOptional, IsNumber, IsDateString, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateAdminDto extends PartialType(CreateAdminDto) {
  @ApiProperty({description: 'First name of the admin'})
  @IsNotEmpty()
  @IsString()
  firstName: string;

  @ApiProperty({description: 'Last name of the admin'})
  @IsNotEmpty()
  @IsString()
  lastName: string;

  @ApiProperty({description: 'Email of the admin'})
  @IsNotEmpty()
  @IsString()
  username: string;

  @ApiProperty({description: 'Password of the admin'})
  @IsNotEmpty()
  @IsString()
  password: string;
}