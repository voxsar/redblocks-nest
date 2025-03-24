import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Reminder } from '../models/reminder.entity';
import { CreateReminderDto } from './dto/create-reminder.dto';
import { UpdateReminderDto } from './dto/update-reminder.dto';

@Injectable()
export class ReminderService {
  constructor(
    @InjectRepository(Reminder)
    private reminderRepository: Repository<Reminder>,
  ) {}

  async create(createReminderDto: CreateReminderDto): Promise<Reminder> {
    const reminder = this.reminderRepository.create({
      ...createReminderDto,
      created_at: new Date(),
      updated_at: new Date(),
    });
    return this.reminderRepository.save(reminder);
  }

  async findAll(query: any): Promise<Reminder[]> {
    const queryBuilder = this.reminderRepository.createQueryBuilder('reminder');

    // Basic filtering
    if (query.status) {
      queryBuilder.andWhere('reminder.status = :status', { status: query.status });
    }

    if (query.priority) {
      queryBuilder.andWhere('reminder.priority = :priority', { priority: query.priority });
    }

    // Pagination
    const page = query.page && parseInt(query.page, 10) > 0 ? parseInt(query.page, 10) : 1;
    const limit = query.limit && parseInt(query.limit, 10) > 0 ? parseInt(query.limit, 10) : 10;
    const skip = (page - 1) * limit;

    queryBuilder.skip(skip).take(limit);

    // Relations
    if (query.withUser) {
      queryBuilder.leftJoinAndSelect('reminder.user', 'user');
    }

    if (query.withAdmin) {
      queryBuilder.leftJoinAndSelect('reminder.admin', 'admin');
    }

    if (query.withComments) {
      queryBuilder.leftJoinAndSelect('reminder.comments', 'comments');
    }

    // Only return non-deleted reminders
    queryBuilder.andWhere('reminder.delete_at IS NULL');

    return queryBuilder.getMany();
  }

  async findOne(id: number): Promise<Reminder> {
    const reminder = await this.reminderRepository.findOne({
      where: { id}, // Ensure soft-deleted reminders are excluded
      relations: ['user', 'admin', 'comments'],
    });

    if (!reminder) {
      throw new NotFoundException(`Reminder with ID ${id} not found`);
    }

    return reminder;
  }

  async update(id: number, updateReminderDto: UpdateReminderDto): Promise<Reminder> {
    const reminder = await this.findOne(id);

    const updatedReminder = {
      ...reminder,
      ...updateReminderDto,
      updated_at: new Date(),
    };

    return this.reminderRepository.save(updatedReminder);
  }

  async remove(id: number): Promise<Reminder> {
    const reminder = await this.findOne(id);

    // Soft delete
    reminder.delete_at = new Date();
    return this.reminderRepository.save(reminder); // Return the soft-deleted entity
  }
}