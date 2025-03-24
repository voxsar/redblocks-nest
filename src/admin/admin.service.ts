// admin/admin.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from '../models/admin.entity';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Admin)
    private adminRepository: Repository<Admin>,
  ) {}

  async create(createAdminDto: CreateAdminDto): Promise<Admin> {
    const admin = this.adminRepository.create({
      ...createAdminDto,
	  created_at: new Date(),
      updated_at: new Date(),
    });
    return this.adminRepository.save(admin);
  }

  async findAll(query: any): Promise<Admin[]> {
    const queryBuilder = this.adminRepository.createQueryBuilder('admin');
    
    // Basic filtering
    if (query.status) {
      queryBuilder.andWhere('admin.status = :status', { status: query.status });
    }
    
    if (query.priority) {
      queryBuilder.andWhere('admin.priority = :priority', { priority: query.priority });
    }
    
    // Pagination
    const page = query.page ? parseInt(query.page, 10) : 1;
    const limit = query.limit ? parseInt(query.limit, 10) : 10;
    const skip = (page - 1) * limit;
    
    queryBuilder.skip(skip).take(limit);
    
    // Relations
    if (query.withUser) {
      queryBuilder.leftJoinAndSelect('admin.user', 'user');
    }
    
    if (query.withAdmin) {
      queryBuilder.leftJoinAndSelect('admin.admin', 'admin');
    }
    
    if (query.withComments) {
      queryBuilder.leftJoinAndSelect('admin.comments', 'comments');
    }
    
    // Only return non-deleted admins
    queryBuilder.andWhere('admin.delete_at IS NULL');
    
    return queryBuilder.getMany();
  }

  async findOne(id: number): Promise<Admin> {
    const admin = await this.adminRepository.findOne({
      where: { id },//, delete_at: null },
      relations: ['user', 'admin', 'comments'],
    });
    
    if (!admin) {
      throw new NotFoundException(`Admin with ID ${id} not found`);
    }
    
    return admin;
  }

  async update(id: number, updateAdminDto: UpdateAdminDto): Promise<Admin> {
    const admin = await this.findOne(id);
    
    const updatedAdmin = {
      ...admin,
      ...updateAdminDto,
      updated_at: new Date(),
    };
    
    return this.adminRepository.save(updatedAdmin);
  }

  async remove(id: number): Promise<void> {
    const admin = await this.findOne(id);
    
    // Soft delete
    admin.delete_at = new Date();
    await this.adminRepository.save(admin);
  }
}