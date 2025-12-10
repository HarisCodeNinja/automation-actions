import logger from '../logger';
import { env } from '../config/env';
import { Transaction } from '../models/transaction';
import { Currency } from '../models/currency';

const STRIPE_CHECKOUT_SESSION_ENDPOINT = 'https://api.stripe.com/v1/checkout/sessions';

export const registerTransactionStripeRedirectWorkflow = (): void => {
  Transaction.addHook('afterCreate', async (createdTransaction: Transaction) => {
    const transaction = createdTransaction.get({ plain: true });

    if (!env.STRIPE_SECRET_KEY) {
      logger.warn({ transactionId: transaction.transactionId }, 'Stripe secret key missing; skipping redirect creation');
      return;
    }

    try {
      const currency = transaction.currencyId ? await Currency.findByPk(transaction.currencyId) : null;
      const currencyCode = currency?.currencyCode?.toLowerCase() ?? 'usd';
      const amountInCents = Math.round(Number(transaction.amount || 0) * 100);

      if (!amountInCents || amountInCents < 0) {
        logger.warn({ transactionId: transaction.transactionId }, 'Stripe redirect skipped: invalid amount');
        return;
      }

      const sessionPayload = new URLSearchParams({
        mode: 'payment',
        success_url: `${env.STRIPE_SUCCESS_URL}?transactionId=${transaction.transactionId}&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${env.STRIPE_CANCEL_URL}?transactionId=${transaction.transactionId}`,
        'line_items[0][price_data][currency]': currencyCode,
        'line_items[0][price_data][product_data][name]': transaction.description || `Transaction ${transaction.transactionId}`,
        'line_items[0][price_data][unit_amount]': amountInCents.toString(),
        'line_items[0][quantity]': '1',
        'metadata[transactionId]': transaction.transactionId,
        client_reference_id: transaction.transactionId,
      });

      const response = await fetch(STRIPE_CHECKOUT_SESSION_ENDPOINT, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: sessionPayload,
      });

      if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`Stripe checkout session failed with status ${response.status}: ${errorBody}`);
      }

      const session = (await response.json()) as { success_url?: string; id?: string };

      if (!session.success_url) {
        throw new Error('Stripe response missing redirect url');
      }

      createdTransaction.setDataValue('paymentRedirectUrl' as any, session.success_url);

      if (session.id && !transaction.referenceNumber) {
        await createdTransaction.update({ referenceNumber: session.id });
      }

      logger.info(
        {
          transactionId: transaction.transactionId,
          stripeSessionId: session.id,
          redirectUrl: session.success_url,
        },
        'Stripe payment redirect created',
      );
    } catch (error) {
      logger.error({ error, transactionId: transaction.transactionId }, 'Stripe payment redirect automation failed');
    }
  });
};
