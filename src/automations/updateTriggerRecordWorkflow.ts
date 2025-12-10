import logger from '../logger';
import { CashPosition } from '../models/cash-position';

/**
 * On CashPosition creation, immediately updates the same record
 * with whatever fields came in (excluding PK/timestamps). This keeps
 * the automation generic—no hardcoded mappings.
 */
export const registerUpdateTriggerRecordWorkflow = (): void => {
  CashPosition.addHook('afterCreate', async (created: CashPosition) => {
    try {
      const plain = created.get({ plain: true }) as Record<string, unknown>;

      const { cashPositionId, createdAt, updatedAt, ...rest } = plain;
      const updatePayload = rest;

      if (!Object.keys(updatePayload).length) {
        logger.warn({ cashPositionId }, 'Update trigger skipped: no fields to update');
        return;
      }

      await created.update(updatePayload);

      logger.info({ cashPositionId, updatePayload }, 'Self-update trigger applied to Cash Position record');
    } catch (error) {
      logger.error({ error, cashPositionId: created.cashPositionId }, 'Self-update trigger failed');
    }
  });
};
