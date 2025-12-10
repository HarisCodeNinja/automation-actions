import { faker } from '@faker-js/faker';
import { BankAccount } from '../../models/bank-account';
import { LegalEntity } from '../../models/legal-entity';
import { Currency } from '../../models/currency';
import { seederConfig } from '../seeder.config';
import { randomElement, randomBoolean, randomPastDate, randomInt } from '../utils';
import logger from '../../logger';

/**
 * Seed Employee data
 */
export async function seedBankAccounts(legalEntities: LegalEntity[], currencies: Currency[]): Promise<BankAccount[]> {
  logger.info(`Seeding ${seederConfig.bankAccount} Bank Accounts...`);
  
  const bankAccounts: BankAccount[] = [];

   const accountTypeOptions = ['Checking',' Savings',' Money Market']


   let legalEntityId: string | undefined;
   let currencyId: string | undefined;


   legalEntityId = randomElement(legalEntities)?.legalEntityId || undefined;
   currencyId = randomElement(currencies)?.currencyId || undefined;



    
 for (let i = 0; i < seederConfig.bankAccount; i++) {
    const bankAccount = await BankAccount.create({
       legalEntityId : legalEntityId,
       currencyId : currencyId,
       accountNumber : faker.lorem.words(3),
       bankName : faker.lorem.words(3),
       accountType : randomElement(accountTypeOptions),
       currentBalance : faker.number.float({ min: 0, max: 1000, fractionDigits: 2 }),
       isActive : randomBoolean(),
       bicSwift : faker.lorem.words(3),
       iban : faker.lorem.words(3),
       openingDate : faker.date.past(),

    });
    bankAccounts.push(bankAccount);
}
  logger.info(`Seeded ${bankAccounts.length} Bank Accounts`);
  return bankAccounts;
}