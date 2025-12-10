import { faker } from '@faker-js/faker';
import { Transaction } from '../../models/transaction';
import { BankAccount } from '../../models/bank-account';
import { Currency } from '../../models/currency';
import { User } from '../../models/user';
import { seederConfig } from '../seeder.config';
import { randomElement, randomBoolean, randomPastDate, randomInt } from '../utils';
import logger from '../../logger';

/**
 * Seed Employee data
 */
export async function seedTransactions(bankAccounts: BankAccount[], currencies: Currency[], users: User[]): Promise<Transaction[]> {
  logger.info(`Seeding ${seederConfig.transaction} Transactions...`);
  
  const transactions: Transaction[] = [];

   const transactionTypeOptions = ['Deposit',' Withdrawal',' TransferIn',' TransferOut',' Fee',' Adjustment']
   const statusOptions = ['Pending',' Completed',' Failed',' Reconciled',' Approved',' Rejected']


   let bankAccountId: string | undefined;
   let currencyId: string | undefined;
   let relatedTransactionId: string | undefined;
   let approvedBy: string | undefined;


   bankAccountId = randomElement(bankAccounts)?.bankAccountId || undefined;
   currencyId = randomElement(currencies)?.currencyId || undefined;
   relatedTransactionId = randomElement(transactions)?.transactionId || undefined;
   approvedBy = randomElement(users)?.userId || undefined;



    
 for (let i = 0; i < seederConfig.transaction; i++) {
    const transaction = await Transaction.create({
       bankAccountId : bankAccountId,
       currencyId : currencyId,
       transactionType : randomElement(transactionTypeOptions),
       amount : faker.number.float({ min: 0, max: 1000, fractionDigits: 2 }),
       transactionDate : faker.date.recent(),
       description : faker.lorem.paragraph(),
       referenceNumber : faker.lorem.words(3),
       status : randomElement(statusOptions),
       relatedTransactionId : relatedTransactionId,
       approvedBy : approvedBy,
       approvalDate : faker.date.recent(),

    });
    transactions.push(transaction);
}
  logger.info(`Seeded ${transactions.length} Transactions`);
  return transactions;
}