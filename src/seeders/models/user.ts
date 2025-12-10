import { faker } from '@faker-js/faker';
import bcrypt from 'bcryptjs';
import { User } from '../../models/user';

import { seederConfig } from '../seeder.config';
import { randomElement, randomBoolean, randomPastDate, randomInt } from '../utils';
import logger from '../../logger';

/**
 * Seed Employee data
 */
export async function seedUsers(): Promise<User[]> {
  logger.info(`Seeding ${seederConfig.user} Users...`);
  
  const users: User[] = [];

   const roleOptions = ['admin','treasuryAnalyst','treasuryManager','financeController']






       const hashedPassword = await bcrypt.hash('mypassword123', 10);

    
 for (let i = 0; i < seederConfig.user; i++) {
    const user = await User.create({
       email : faker.internet.email(),
       username : faker.lorem.words(3),
       password : hashedPassword,
       role : randomElement(roleOptions),

    });
    users.push(user);
}
  logger.info(`Seeded ${users.length} Users`);
  return users;
}