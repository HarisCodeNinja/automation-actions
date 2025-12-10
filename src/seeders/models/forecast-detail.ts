import { faker } from '@faker-js/faker';
import { ForecastDetail } from '../../models/forecast-detail';
import { ForecastScenario } from '../../models/forecast-scenario';
import { BankAccount } from '../../models/bank-account';
import { Currency } from '../../models/currency';
import { seederConfig } from '../seeder.config';
import { randomElement, randomBoolean, randomPastDate, randomInt } from '../utils';
import logger from '../../logger';

/**
 * Seed Employee data
 */
export async function seedForecastDetails(forecastScenarios: ForecastScenario[], bankAccounts: BankAccount[], currencies: Currency[]): Promise<ForecastDetail[]> {
  logger.info(`Seeding ${seederConfig.forecastDetail} Forecast Details...`);
  
  const forecastDetails: ForecastDetail[] = [];

   const forecastCategoryOptions = ['Operating',' Investing',' Financing',' Other']


   let forecastScenarioId: string | undefined;
   let bankAccountId: string | undefined;
   let currencyId: string | undefined;


   forecastScenarioId = randomElement(forecastScenarios)?.forecastScenarioId || undefined;
   bankAccountId = randomElement(bankAccounts)?.bankAccountId || undefined;
   currencyId = randomElement(currencies)?.currencyId || undefined;



    
 for (let i = 0; i < seederConfig.forecastDetail; i++) {
    const forecastDetail = await ForecastDetail.create({
       forecastScenarioId : forecastScenarioId,
       bankAccountId : bankAccountId,
       currencyId : currencyId,
       forecastDate : faker.date.past(),
       forecastedAmount : faker.number.float({ min: 0, max: 1000, fractionDigits: 2 }),
       forecastCategory : randomElement(forecastCategoryOptions),

    });
    forecastDetails.push(forecastDetail);
}
  logger.info(`Seeded ${forecastDetails.length} Forecast Details`);
  return forecastDetails;
}