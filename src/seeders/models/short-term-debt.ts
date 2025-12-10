import { faker } from '@faker-js/faker';
import { ShortTermDebt } from '../../models/short-term-debt';
import { LegalEntity } from '../../models/legal-entity';
import { Currency } from '../../models/currency';
import { seederConfig } from '../seeder.config';
import { randomElement, randomBoolean, randomPastDate, randomInt } from '../utils';
import logger from '../../logger';

/**
 * Seed Employee data
 */
export async function seedShortTermDebts(legalEntities: LegalEntity[], currencies: Currency[]): Promise<ShortTermDebt[]> {
  logger.info(`Seeding ${seederConfig.shortTermDebt} Short Term Debts...`);
  
  const shortTermDebts: ShortTermDebt[] = [];

   const debtTypeOptions = ['Line of Credit',' Commercial Paper',' Short-term Loan',' Revolving Credit Facility',' Overdraft',' Other']
   const statusOptions = ['Active',' Repaid',' Defaulted',' Planned']


   let legalEntityId: string | undefined;
   let currencyId: string | undefined;


   legalEntityId = randomElement(legalEntities)?.legalEntityId || undefined;
   currencyId = randomElement(currencies)?.currencyId || undefined;



    
 for (let i = 0; i < seederConfig.shortTermDebt; i++) {
    const shortTermDebt = await ShortTermDebt.create({
       legalEntityId : legalEntityId,
       currencyId : currencyId,
       debtType : randomElement(debtTypeOptions),
       amountBorrowed : faker.number.float({ min: 0, max: 1000, fractionDigits: 2 }),
       borrowingDate : faker.date.past(),
       repaymentDate : faker.date.past(),
       interestRate : faker.number.float({ min: 0, max: 1000, fractionDigits: 2 }),
       outstandingBalance : faker.number.float({ min: 0, max: 1000, fractionDigits: 2 }),
       status : randomElement(statusOptions),

    });
    shortTermDebts.push(shortTermDebt);
}
  logger.info(`Seeded ${shortTermDebts.length} Short Term Debts`);
  return shortTermDebts;
}