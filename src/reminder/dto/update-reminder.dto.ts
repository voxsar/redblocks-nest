import { PartialType } from '@nestjs/mapped-types';
import { CreateReminderDto } from './create-reminder.dto';
import { IsNotEmpty, IsString, IsOptional, IsNumber, IsDateString, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';


export class UpdateReminderDto extends PartialType(CreateReminderDto) {
	@ApiProperty({description: 'Reminder body'})
	@IsNotEmpty()
	@IsString()
	reminder: string;
  
	@ApiProperty({description: 'Task where the reminder is posted'})
	@IsNotEmpty()
	@IsNumber()
	task_id: number;
}