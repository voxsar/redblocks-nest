// task/task.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from '../models/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) {}

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    const task = this.taskRepository.create({
      ...createTaskDto,
	  created_at: new Date(),
      updated_at: new Date(),
    });
    return this.taskRepository.save(task);
  }

  async findAll(query: any): Promise<Task[]> {
    const queryBuilder = this.taskRepository.createQueryBuilder('task');
    
    // Basic filtering
    if (query.status) {
      queryBuilder.andWhere('task.status = :status', { status: query.status });
    }
    
    if (query.priority) {
      queryBuilder.andWhere('task.priority = :priority', { priority: query.priority });
    }
    
    // Pagination
    const page = query.page ? parseInt(query.page, 10) : 1;
    const limit = query.limit ? parseInt(query.limit, 10) : 10;
    const skip = (page - 1) * limit;
    
    queryBuilder.skip(skip).take(limit);
    
    // Relations
    if (query.withUser) {
      queryBuilder.leftJoinAndSelect('task.user', 'user');
    }
    
    if (query.withAdmin) {
      queryBuilder.leftJoinAndSelect('task.admin', 'admin');
    }
    
    if (query.withComments) {
      queryBuilder.leftJoinAndSelect('task.comments', 'comments');
    }
    
    // Only return non-deleted tasks
    queryBuilder.andWhere('task.delete_at IS NULL');
    
    return queryBuilder.getMany();
  }

  async findOne(id: number): Promise<Task> {
    const task = await this.taskRepository.findOne({
      where: { id },
      relations: ['comments', 'user', 'admin'],
    });
    
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    
    return task;
  }

  async update(id: number, updateTaskDto: UpdateTaskDto): Promise<Task> {
    const task = await this.findOne(id);
    
    const updatedTask = {
      ...task,
      ...updateTaskDto,
      updated_at: new Date(),
    };
    
    return this.taskRepository.save(updatedTask);
  }

  async remove(id: number): Promise<void> {
    const task = await this.findOne(id);
    
    // Soft delete
    task.delete_at = new Date();
    await this.taskRepository.save(task);
  }
}