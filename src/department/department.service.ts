// department/department.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Department } from '../models/department.entity';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { UpdateDepartmentDto } from './dto/update-department.dto';

@Injectable()
export class DepartmentService {
  constructor(
    @InjectRepository(Department)
    private departmentRepository: Repository<Department>,
  ) {}

  async create(createDepartmentDto: CreateDepartmentDto): Promise<Department> {
    const department = this.departmentRepository.create({
      ...createDepartmentDto,
	  created_at: new Date(),
      updated_at: new Date(),
    });
    return this.departmentRepository.save(department);
  }

  async findAll(query: any): Promise<Department[]> {
    const queryBuilder = this.departmentRepository.createQueryBuilder('department');
    
    // Basic filtering
    if (query.status) {
      queryBuilder.andWhere('department.status = :status', { status: query.status });
    }
    
    if (query.priority) {
      queryBuilder.andWhere('department.priority = :priority', { priority: query.priority });
    }
    
    // Pagination
    const page = query.page ? parseInt(query.page, 10) : 1;
    const limit = query.limit ? parseInt(query.limit, 10) : 10;
    const skip = (page - 1) * limit;
    
    queryBuilder.skip(skip).take(limit);
    
    // Relations
    if (query.withUser) {
      queryBuilder.leftJoinAndSelect('department.user', 'user');
    }
    
    if (query.withComments) {
      queryBuilder.leftJoinAndSelect('department.comments', 'comments');
    }
    
    // Only return non-deleted departments
    queryBuilder.andWhere('department.delete_at IS NULL');
    
    return queryBuilder.getMany();
  }

  async findOne(id: number): Promise<Department> {
    const department = await this.departmentRepository.findOne({
      where: { id },//, delete_at: null },
      relations: ['users'],
    });
    
    if (!department) {
      throw new NotFoundException(`Department with ID ${id} not found`);
    }
    
    return department;
  }

  async update(id: number, updateDepartmentDto: UpdateDepartmentDto): Promise<Department> {
    const department = await this.findOne(id);
    
    const updatedDepartment = {
      ...department,
      ...updateDepartmentDto,
      updated_at: new Date(),
    };
    
    return this.departmentRepository.save(updatedDepartment);
  }

  async remove(id: number): Promise<void> {
    const department = await this.findOne(id);
    
    // Soft delete
    department.delete_at = new Date();
    await this.departmentRepository.save(department);
  }
}