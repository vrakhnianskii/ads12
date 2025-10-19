import { Entity, PrimaryColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Project } from './Project';

@Entity('reports')
export class Report {
  @PrimaryColumn({ type: 'varchar', length: 100 })
  id: string;

  @Column({ type: 'varchar', length: 100 })
  projectId: string;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'jsonb' })
  selections: {
    accounts: string[];
    campaigns: string[];
    adsets: string[];
    ads: string[];
    creatives: string[];
  };

  @Column({ type: 'varchar', length: 50, default: 'campaigns' })
  activeTab: string;

  @Column({ type: 'text', array: true })
  selectedMetrics: string[];

  @Column({ type: 'jsonb' })
  chartSlots: any;

  @Column({ type: 'jsonb' })
  metricCards: any;

  @Column({ type: 'boolean', default: false })
  pinned: boolean;

  @Column({ type: 'text', array: true, default: '{}' })
  tags: string[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => Project, project => project.reports)
  @JoinColumn({ name: 'projectId' })
  project: Project;
}
