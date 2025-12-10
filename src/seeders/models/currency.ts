import { faker } from '@faker-js/faker';
import { Currency } from '../../models/currency';

import { seederConfig } from '../seeder.config';
import { randomElement, randomBoolean, randomPastDate, randomInt } from '../utils';
import logger from '../../logger';

/**
 * Seed Employee data
 */
export async function seedCurrencies(): Promise<Currency[]> {
  logger.info(`Seeding ${seederConfig.currency} Currencies...`);
  
  const currencies: Currency[] = [];








    
 for (let i = 0; i < seederConfig.currency; i++) {
    const currency = await Currency.create({
       currencyCode : faker.lorem.words(3),
       currencyName : faker.lorem.words(3),
       symbol : faker.lorem.words(3),
       exchangeRateToBase : faker.number.float({ min: 0, max: 1000, fractionDigits: 2 }),

    });
    currencies.push(currency);
}
  logger.info(`Seeded ${currencies.length} Currencies`);
  return currencies;
}