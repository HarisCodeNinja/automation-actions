import { faker } from '@faker-js/faker';
import { ShortTermInvestment } from '../../models/short-term-investment';
import { LegalEntity } from '../../models/legal-entity';
import { Currency } from '../../models/currency';
import { seederConfig } from '../seeder.config';
import { randomElement, randomBoolean, randomPastDate, randomInt } from '../utils';
import logger from '../../logger';

/**
 * Seed Employee data
 */
export async function seedShortTermInvestments(legalEntities: LegalEntity[], currencies: Currency[]): Promise<ShortTermInvestment[]> {
  logger.info(`Seeding ${seederConfig.shortTermInvestment} Short Term Investments...`);
  
  const shortTermInvestments: ShortTermInvestment[] = [];

   const investmentTypeOptions = ['Money Market Fund',' Commercial Paper',' Certificate of Deposit (CD)',' Treasury Bill',' Repurchase Agreement',' Other']
   const statusOptions = ['Active',' Matured',' Liquidated',' Planned']


   let legalEntityId: string | undefined;
   let currencyId: string | undefined;


   legalEntityId = randomElement(legalEntities)?.legalEntityId || undefined;
   currencyId = randomElement(currencies)?.currencyId || undefined;



    
 for (let i = 0; i < seederConfig.shortTermInvestment; i++) {
    const shortTermInvestment = await ShortTermInvestment.create({
       legalEntityId : legalEntityId,
       currencyId : currencyId,
       investmentType : randomElement(investmentTypeOptions),
       amountInvested : faker.number.float({ min: 0, max: 1000, fractionDigits: 2 }),
       investmentDate : faker.date.past(),
       maturityDate : faker.date.past(),
       interestRate : faker.number.float({ min: 0, max: 1000, fractionDigits: 2 }),
       expectedReturn : faker.number.float({ min: 0, max: 1000, fractionDigits: 2 }),
       status : randomElement(statusOptions),

    });
    shortTermInvestments.push(shortTermInvestment);
}
  logger.info(`Seeded ${shortTermInvestments.length} Short Term Investments`);
  return shortTermInvestments;
}