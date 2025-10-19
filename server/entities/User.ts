import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Project } from './Project';
import { Note } from './Note';
import { AdAccount } from './AdAccount';
import { Permission } from './Permission';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 50, default: 'user' })
  role: string;

  @Column({ type: 'text', nullable: true })
  avatar: string;

  @Column({ type: 'varchar', length: 20, default: 'dark' })
  theme: string;

  @Column({ type: 'varchar', length: 10, default: 'ru' })
  language: string;

  @Column({ type: 'boolean', default: true })
  notificationsEnabled: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Project, project => project.user)
  projects: Project[];

  @OneToMany(() => Note, note => note.user)
  notes: Note[];

  @OneToMany(() => AdAccount, account => account.user)
  adAccounts: AdAccount[];

  @OneToMany(() => Permission, permission => permission.user)
  permissions: Permission[];
}
