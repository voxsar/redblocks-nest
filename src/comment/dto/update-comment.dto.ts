
// comment/dto/update-comment.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateCommentDto } from './create-comment.dto';
import { IsNotEmpty, IsString, IsOptional, IsNumber, IsDateString, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateCommentDto extends PartialType(CreateCommentDto) {
  @ApiProperty({description: 'Comment message body'})
  @IsNotEmpty()
  @IsString()
  message: string;

  @ApiProperty({description: 'Task where the comment is posted'})
  @IsNotEmpty()
  @IsNumber()
  task_id: number;

  @ApiProperty({description: 'User who posted the comment'})
  @IsNotEmpty()
  @IsNumber()
  user_id: number;

  @ApiProperty({description: 'Admin who posted the comment'})
  @IsOptional()
  @IsNumber()
  admin_id: number;
}