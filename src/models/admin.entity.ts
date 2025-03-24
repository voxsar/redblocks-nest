
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { Task } from './task.entity';
import { Comment } from './comment.entity';
import { RelationId, ManyToOne, OneToMany } from 'typeorm';

@Entity()
export class Admin {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  username: string;

  @Column()
  password: string;

  @Column({ default: true })
  isActive: boolean;
  
  @Column()
  duedate_at: Date;

  @Column({ default: new Date() })
  created_at: Date;

  @Column()
  updated_at: Date;

  @Column({ default: null })
  delete_at: Date;

  @OneToMany(() => Task, task => task.admin)
  tasks: Task[];  // Should be an array of Tasks, not Admin

  @OneToMany(() => Comment, comment => comment.admin)
  comments: Comment;

  /**
   * 

  @RelationId((admin: Admin) => admin.tasks)
  admin_id: number;
  
  @RelationId((admin: Admin) => admin.comments)
  comment_id: number;
   */
}
