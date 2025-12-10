import { faker } from '@faker-js/faker';
import { AuditTrail } from '../../models/audit-trail';
import { User } from '../../models/user';
import { seederConfig } from '../seeder.config';
import { randomElement, randomBoolean, randomPastDate, randomInt } from '../utils';
import logger from '../../logger';

/**
 * Seed Employee data
 */
export async function seedAuditTrails(users: User[]): Promise<AuditTrail[]> {
  logger.info(`Seeding ${seederConfig.auditTrail} Audit Trails...`);
  
  const auditTrails: AuditTrail[] = [];



   let userId: string | undefined;


   userId = randomElement(users)?.userId || undefined;



    
 for (let i = 0; i < seederConfig.auditTrail; i++) {
    const auditTrail = await AuditTrail.create({
       userId : userId,
       actionType : faker.lorem.words(3),
       tableName : faker.lorem.words(3),
       recordId : faker.lorem.words(3),
       oldValue : JSON.stringify({ key: faker.lorem.word(), value: faker.lorem.sentence() }),
       newValue : JSON.stringify({ key: faker.lorem.word(), value: faker.lorem.sentence() }),

    });
    auditTrails.push(auditTrail);
}
  logger.info(`Seeded ${auditTrails.length} Audit Trails`);
  return auditTrails;
}