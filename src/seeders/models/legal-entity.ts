import { faker } from '@faker-js/faker';
import { LegalEntity } from '../../models/legal-entity';

import { seederConfig } from '../seeder.config';
import { randomElement, randomBoolean, randomPastDate, randomInt } from '../utils';
import logger from '../../logger';

/**
 * Seed Employee data
 */
export async function seedLegalEntities(): Promise<LegalEntity[]> {
  logger.info(`Seeding ${seederConfig.legalEntity} Legal Entities...`);
  
  const legalEntities: LegalEntity[] = [];








    
 for (let i = 0; i < seederConfig.legalEntity; i++) {
    const legalEntity = await LegalEntity.create({
       entityName : faker.lorem.words(3),
       country : faker.lorem.words(3),
       taxId : faker.lorem.words(3),
       address : faker.lorem.paragraph(),
       contactPerson : faker.lorem.words(3),
       contactEmail : faker.internet.email(),

    });
    legalEntities.push(legalEntity);
}
  logger.info(`Seeded ${legalEntities.length} Legal Entities`);
  return legalEntities;
}