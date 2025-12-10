import { faker } from '@faker-js/faker';
import { CashPosition } from '../../models/cash-position';
import { BankAccount } from '../../models/bank-account';
import { Currency } from '../../models/currency';
import { seederConfig } from '../seeder.config';
import { randomElement, randomBoolean, randomPastDate, randomInt } from '../utils';
import logger from '../../logger';

/**
 * Seed Employee data
 */
export async function seedCashPositions(bankAccounts: BankAccount[], currencies: Currency[]): Promise<CashPosition[]> {
  logger.info(`Seeding ${seederConfig.cashPosition} Cash Positions...`);
  
  const cashPositions: CashPosition[] = [];



   let bankAccountId: string | undefined;
   let currencyId: string | undefined;


   bankAccountId = randomElement(bankAccounts)?.bankAccountId || undefined;
   currencyId = randomElement(currencies)?.currencyId || undefined;



    
 for (let i = 0; i < seederConfig.cashPosition; i++) {
    const cashPosition = await CashPosition.create({
       bankAccountId : bankAccountId,
       currencyId : currencyId,
       positionDate : faker.date.past(),
       openingBalance : faker.number.float({ min: 0, max: 1000, fractionDigits: 2 }),
       totalDeposit : faker.number.float({ min: 0, max: 1000, fractionDigits: 2 }),
       totalWithdrawal : faker.number.float({ min: 0, max: 1000, fractionDigits: 2 }),
       closingBalance : faker.number.float({ min: 0, max: 1000, fractionDigits: 2 }),

    });
    cashPositions.push(cashPosition);
}
  logger.info(`Seeded ${cashPositions.length} Cash Positions`);
  return cashPositions;
}