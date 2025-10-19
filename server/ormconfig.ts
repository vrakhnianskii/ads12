import { DataSource } from 'typeorm';
import { User } from './entities/User';
import { Project } from './entities/Project';
import { Report } from './entities/Report';
import { Note } from './entities/Note';
import { AdAccount } from './entities/AdAccount';
import { Permission } from './entities/Permission';
import { Pixel } from './entities/Pixel';
import { Audience } from './entities/Audience';
import { MetricPreset } from './entities/MetricPreset';
import { CalculatedMetric } from './entities/CalculatedMetric';

const databaseUrl = process.env.DATABASE_URL || 
  `postgresql://${process.env.PGUSER || 'flowise'}:${process.env.FLOWISE_DB_PASSWORD}@${process.env.PGHOST || '92.113.151.229'}:${process.env.PGPORT || 5432}/${process.env.PGDATABASE || 'flowise'}`;

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: databaseUrl,
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
  entities: [
    User,
    Project,
    Report,
    Note,
    AdAccount,
    Permission,
    Pixel,
    Audience,
    MetricPreset,
    CalculatedMetric
  ],
  migrations: ['server/migrations/*.ts'],
  subscribers: [],
});
