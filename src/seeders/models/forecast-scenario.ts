import { faker } from '@faker-js/faker';
import { ForecastScenario } from '../../models/forecast-scenario';
import { User } from '../../models/user';
import { seederConfig } from '../seeder.config';
import { randomElement, randomBoolean, randomPastDate, randomInt } from '../utils';
import logger from '../../logger';

/**
 * Seed Employee data
 */
export async function seedForecastScenarios(users: User[]): Promise<ForecastScenario[]> {
  logger.info(`Seeding ${seederConfig.forecastScenario} Forecast Scenarios...`);
  
  const forecastScenarios: ForecastScenario[] = [];

   const statusOptions = ['Draft',' Finalized',' Archived']


   let createdBy: string | undefined;
   let finalizedBy: string | undefined;


   createdBy = randomElement(users)?.userId || undefined;
   finalizedBy = randomElement(users)?.userId || undefined;



    
 for (let i = 0; i < seederConfig.forecastScenario; i++) {
    const forecastScenario = await ForecastScenario.create({
       scenarioName : faker.lorem.words(3),
       startDate : faker.date.past(),
       endDate : faker.date.past(),
       description : faker.lorem.paragraph(),
       status : randomElement(statusOptions),
       createdBy : createdBy,
       finalizedBy : finalizedBy,
       finalizedDate : faker.date.recent(),

    });
    forecastScenarios.push(forecastScenario);
}
  logger.info(`Seeded ${forecastScenarios.length} Forecast Scenarios`);
  return forecastScenarios;
}