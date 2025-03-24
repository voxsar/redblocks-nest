
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { User } from './user.entity';
import { Admin } from './admin.entity';
import { Task } from './task.entity';
import { RelationId, ManyToOne } from 'typeorm';

@Entity()
export class Comment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  message: string;

  @ManyToOne(() => Task, task => task.comments)
  task: Task;

  @ManyToOne(() => User, user => user.comments)
  user: User;

  @ManyToOne(() => Admin, admin => admin.comments)
  admin: Admin;

  @Column({ default: new Date() })
  created_at: Date;

  @Column()
  updated_at: Date;

  @Column({ default: null })
  delete_at: Date;

  /*@RelationId((comment: Comment) => comment.task)
  task_id: number;

  @RelationId((comment: Comment) => comment.admin)
  user_id: number;

  @RelationId((comment: Comment) => comment.admin)
  admin_id: number; */
}
