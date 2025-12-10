import { runSeeder } from './index';
import { sequelize } from '../config/db';
import logger from '../logger';

/**
 * Standalone script to run the database seeder
 * Usage: npm run seed
 */

async function main() {
  try {
    logger.info('Database Seeder Script');
    logger.info('======================');
    
    // Wait for database connection
    await sequelize.authenticate();
    logger.info('Database connection established');
    
    // Run the seeder
    await runSeeder();
    
    logger.info('Seeding process completed!');
    process.exit(0);
  } catch (error) {
    logger.error({ error }, 'Fatal error');
    process.exit(1);
  }
}

main();
