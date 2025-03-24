import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { Comment } from './comment.entity';
import { User } from './user.entity';
import { Admin } from './admin.entity';
import { RelationId, OneToMany, ManyToOne } from 'typeorm';

@Entity()
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  taskName: string;

  @Column()
  priority: string;

  @Column({ default: 'pending' })
  status: string;

  @Column()
  duedate_at: Date;

  @Column({ default: new Date() })
  created_at: Date;

  @Column()
  updated_at: Date;

  @Column({ default: null })
  delete_at: Date;

  @OneToMany(() => Comment, comment => comment.task)
  comments: Comment[]; // Fixed: Changed type from Comment to Comment[]

  @ManyToOne(() => User, user => user.tasks)
  user: User;

  @ManyToOne(() => Admin, admin => admin.tasks)
  admin: Admin;
  /**
   * 

  @RelationId((task: Task) => task.comments)
  comment_id: number[];

  @RelationId((task: Task) => task.user)
  user_id: number;

  @RelationId((task: Task) => task.admin)
  admin_id: number;
   */
}