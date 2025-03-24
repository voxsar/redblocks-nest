
import { Entity, Column, PrimaryGeneratedColumn, JoinColumn } from 'typeorm';
import { Task } from './task.entity';
import { Comment } from './comment.entity';
import { RelationId, OneToMany, ManyToOne } from 'typeorm';
import { Department } from './department.entity';

@Entity()
export class User {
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
	
  @OneToMany(() => Task, task => task.user)
  tasks: Task[];  // Should be an array of Tasks, not Admin

  @OneToMany(() => Comment, comment => comment.user)
  comments: Comment;

  @ManyToOne(() => Department, (department) => department.users, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'department_id' }) // Explicitly define the join column
  department: Department;

  /**
   * 
  
  @RelationId((task: Task) => task.user)
  admin_id: number;
  
  @RelationId((user: User) => user.comments)
  comment_id: number;
   */
}
