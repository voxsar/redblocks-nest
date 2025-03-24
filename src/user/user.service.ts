// user/user.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../models/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const user = this.userRepository.create({
      ...createUserDto,
      updated_at: new Date(),
    });
    return this.userRepository.save(user);
  }

  async findAll(query: any): Promise<User[]> {
    const queryBuilder = this.userRepository.createQueryBuilder('user');
    
    // Basic filtering
    if (query.status) {
      queryBuilder.andWhere('user.status = :status', { status: query.status });
    }
    
    if (query.priority) {
      queryBuilder.andWhere('user.priority = :priority', { priority: query.priority });
    }
    
    // Pagination
    const page = query.page ? parseInt(query.page, 10) : 1;
    const limit = query.limit ? parseInt(query.limit, 10) : 10;
    const skip = (page - 1) * limit;
    
    queryBuilder.skip(skip).take(limit);
    
    // Relations
    if (query.withUser) {
      queryBuilder.leftJoinAndSelect('user.user', 'user');
    }
    
    if (query.withUser) {
      queryBuilder.leftJoinAndSelect('user.user', 'user');
    }
    
    if (query.withComments) {
      queryBuilder.leftJoinAndSelect('user.comments', 'comments');
    }
    
    // Only return non-deleted users
    queryBuilder.andWhere('user.delete_at IS NULL');
    
    return queryBuilder.getMany();
  }

  async findOne(id: number): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: [],
    });
    
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);
    
    const updatedUser = {
      ...user,
      ...updateUserDto,
      updated_at: new Date(),
    };
    
    return this.userRepository.save(updatedUser);
  }

  async remove(id: number): Promise<void> {
    const user = await this.findOne(id);
    
    // Soft delete
    user.delete_at = new Date();
    await this.userRepository.save(user);
  }
}