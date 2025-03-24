

// department/dto/create-department.dto.ts
import { IsNotEmpty, IsString, IsOptional, IsBoolean, IsNumber, IsDateString, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDepartmentDto {
  @ApiProperty({description: 'Name of the department'})
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({description: 'Is the department active'})
  @IsOptional()
  @IsBoolean()
  isActive: boolean;
}