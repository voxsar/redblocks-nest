
// department/dto/update-department.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { IsNotEmpty, IsString, IsOptional, IsBoolean, IsNumber, IsDateString, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { CreateDepartmentDto } from './create-department.dto';

export class UpdateDepartmentDto extends PartialType(CreateDepartmentDto) {
	@ApiProperty({description: 'Name of the department'})
	@IsNotEmpty()
	@IsString()
	name: string;

	@ApiProperty({description: 'Is the department active'})
	@IsOptional()
	@IsBoolean()
	isActive: boolean;
}