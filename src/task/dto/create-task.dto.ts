// task/dto/create-task.dto.ts
import { IsNotEmpty, IsString, IsOptional, IsNumber, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTaskDto {
  @ApiProperty({description: 'Name of the task'})
  @IsNotEmpty()
  @IsString()
  taskName: string;

  @ApiProperty({description: 'Priority of the task'})
  @IsNotEmpty()
  @IsString()
  priority: string;

  @ApiProperty({description: 'Status of the task'})
  @IsOptional()
  @IsString()
  status: string;

  @ApiProperty({description: 'Assigned Due Date of the task'})
  @IsNotEmpty()
  @IsDateString()
  duedate_at: Date;

  @ApiProperty({description: 'User ID of the task'})
  @IsOptional()
  @IsNumber()
  user_id: number;

  @ApiProperty({description: 'Admin ID of the task'})
  @IsOptional()
  @IsNumber()
  admin_id: number;
}