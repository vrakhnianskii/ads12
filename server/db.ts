import 'reflect-metadata';
import { AppDataSource } from './ormconfig';

export { AppDataSource };

export const initializeDatabase = async () => {
  try {
    await AppDataSource.initialize();
    console.log('✓ TypeORM initialized successfully');
    console.log('✓ PostgreSQL connected to database');
    return true;
  } catch (error) {
    console.error('TypeORM initialization error:', error);
    return false;
  }
};

export const getRepository = <T>(entity: new () => T) => {
  return AppDataSource.getRepository(entity);
};
