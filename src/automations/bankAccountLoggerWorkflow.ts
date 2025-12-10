import logger from '../logger';
import { BankAccount } from '../models/bank-account';

/**
 * On BankAccount creation, logs the created record (analog to a
 * "logger" action with variable = {{bankAccounts}}).
 */
export const registerBankAccountLoggerWorkflow = (): void => {
  BankAccount.addHook('afterCreate', async (created: BankAccount) => {
    try {
      const payload = created.get({ plain: true });
      logger.info(
        { bankAccount: payload },
        'Bank Account created (logger automation)',
      );
    } catch (error) {
      logger.error(
        { error },
        'Bank Account logger automation failed to log record',
      );
    }
  });
};
