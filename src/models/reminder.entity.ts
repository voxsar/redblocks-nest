
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Reminder {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  reminder: string;

  @Column()
  task_id: number;

  @Column({ default: new Date() })
  created_at: Date;

  @Column()
  updated_at: Date;

  @Column({ default: null })
  delete_at: Date;
}
