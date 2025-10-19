import { Entity, PrimaryColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './User';
import { Project } from './Project';

@Entity('notes')
export class Note {
  @PrimaryColumn({ type: 'varchar', length: 100 })
  id: string;

  @Column({ type: 'varchar', length: 100 })
  projectId: string;

  @Column({ type: 'int' })
  userId: number;

  @Column({ type: 'varchar', length: 50, default: 'user' })
  type: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'varchar', length: 50, default: 'medium' })
  priority: string;

  @Column({ type: 'varchar', length: 50, default: 'pending' })
  status: string;

  @Column({ type: 'text', array: true, default: '{}' })
  tags: string[];

  @Column({ type: 'jsonb', default: '[]' })
  relatedTo: { type: string; id: string; name: string }[];

  @Column({ type: 'boolean', default: false })
  pinned: boolean;

  @Column({ type: 'jsonb', nullable: true })
  aiInsights: {
    confidence: number;
    dataPeriod: string;
    keyMetrics: { name: string; value: string; change: string }[];
    suggestedAction: string;
  };

  @Column({ type: 'varchar', length: 255 })
  createdBy: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => User, user => user.notes)
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToOne(() => Project, project => project.notes)
  @JoinColumn({ name: 'projectId' })
  project: Project;
}
