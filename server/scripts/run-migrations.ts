import 'reflect-metadata';
import { AppDataSource } from '../ormconfig';

async function runMigrations() {
  try {
    console.log('Connecting to database...');
    await AppDataSource.initialize();
    console.log('✓ Database connected');

    console.log('Running migrations...');
    await AppDataSource.runMigrations();
    console.log('✓ Migrations completed successfully');

    await AppDataSource.destroy();
    console.log('✓ Connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

runMigrations();
