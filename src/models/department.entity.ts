
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { RelationId, OneToMany } from 'typeorm';
import { User } from './user.entity';
@Entity()
export class Department {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: new Date() })
  created_at: Date;

  @Column()
  updated_at: Date;

  @Column({ default: null })
  delete_at: Date;

  @OneToMany(() => User, (user) => user.department)
  users: User[];
}
