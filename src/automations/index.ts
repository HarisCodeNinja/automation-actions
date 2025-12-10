import { registerTransactionStripeRedirectWorkflow } from './transactionStripeRedirectWorkflow';
import { registerUpdateTriggerRecordWorkflow } from './updateTriggerRecordWorkflow';
import { registerBankAccountLoggerWorkflow } from './bankAccountLoggerWorkflow';

export const registerAutomations = (): void => {
  registerTransactionStripeRedirectWorkflow();
  registerUpdateTriggerRecordWorkflow();
  registerBankAccountLoggerWorkflow();
};
