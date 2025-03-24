// comment/comment.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comment } from '../models/comment.entity';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@Injectable()
export class CommentService {
  constructor(
    @InjectRepository(Comment)
    private commentRepository: Repository<Comment>,
  ) {}

  async create(createCommentDto: CreateCommentDto): Promise<Comment> {
    const comment = this.commentRepository.create({
      ...createCommentDto,
	  created_at: new Date(),
      updated_at: new Date(),
    });
    return this.commentRepository.save(comment);
  }

  async findAll(query: any): Promise<Comment[]> {
    const queryBuilder = this.commentRepository.createQueryBuilder('comment');
    
    // Basic filtering
    if (query.status) {
      queryBuilder.andWhere('comment.status = :status', { status: query.status });
    }
    
    if (query.priority) {
      queryBuilder.andWhere('comment.priority = :priority', { priority: query.priority });
    }
    
    // Pagination
    const page = query.page ? parseInt(query.page, 10) : 1;
    const limit = query.limit ? parseInt(query.limit, 10) : 10;
    const skip = (page - 1) * limit;
    
    queryBuilder.skip(skip).take(limit);
    
    // Relations
    if (query.withUser) {
      queryBuilder.leftJoinAndSelect('comment.user', 'user');
    }
    
    if (query.withAdmin) {
      queryBuilder.leftJoinAndSelect('comment.admin', 'admin');
    }
    
    if (query.withComments) {
      queryBuilder.leftJoinAndSelect('comment.comments', 'comments');
    }
    
    // Only return non-deleted comments
    queryBuilder.andWhere('comment.delete_at IS NULL');
    
    return queryBuilder.getMany();
  }

  async findOne(id: number): Promise<Comment> {
    const comment = await this.commentRepository.findOne({
      where: { id },
      relations: ['task', 'user', 'admin'],
    });
    
    if (!comment) {
      throw new NotFoundException(`Comment with ID ${id} not found`);
    }
    
    return comment;
  }

  async update(id: number, updateCommentDto: UpdateCommentDto): Promise<Comment> {
    const comment = await this.findOne(id);
    
    const updatedComment = {
      ...comment,
      ...updateCommentDto,
      updated_at: new Date(),
    };
    
    return this.commentRepository.save(updatedComment);
  }

  async remove(id: number): Promise<void> {
    const comment = await this.findOne(id);
    
    // Soft delete
    comment.delete_at = new Date();
    await this.commentRepository.save(comment);
  }
}