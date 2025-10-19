import { Entity, PrimaryColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './User';

@Entity('ad_accounts')
export class AdAccount {
  @PrimaryColumn({ type: 'varchar', length: 100 })
  id: string;

  @Column({ type: 'int' })
  userId: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 10 })
  currency: string;

  @Column({ type: 'varchar', length: 50 })
  status: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  spendCap: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  balance: string;

  @Column({ type: 'int', default: 0 })
  campaigns: number;

  @Column({ type: 'int', default: 0 })
  activeCampaigns: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => User, user => user.adAccounts)
  @JoinColumn({ name: 'userId' })
  user: User;
}
