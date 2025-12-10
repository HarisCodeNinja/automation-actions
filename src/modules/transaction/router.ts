import { Router, Request, Response, NextFunction } from 'express';
import asyncHandler from 'express-async-handler';
import { validateZodSchema } from '../../middleware/zodValidation';
import { validateAccessToken, requireRoles } from '../../helper/auth';
import {transactionQueryValidator, createTransactionPayloadValidator, updateTransactionPayloadValidator, transactionParamValidator} from './validation';
import {fetchTransactionList, selectTransaction, addTransaction, editTransaction, updateTransaction, getTransaction, deleteTransaction} from './service';
import { QueryTransactionInput } from './types';


export const TransactionRoutes: Router = Router();

TransactionRoutes.get('/', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(transactionQueryValidator, 'query'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await fetchTransactionList(req.query as unknown as QueryTransactionInput);
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

TransactionRoutes.get('/select', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectTransaction();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

TransactionRoutes.post('/', validateAccessToken, requireRoles(['user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(createTransactionPayloadValidator, 'body'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await addTransaction(req.body);
    const status = (result as any).statusCode || 201;
    res.status(status).json(result);
  }),
);

TransactionRoutes.get('/:transactionId', validateAccessToken, requireRoles(['user:treasuryManager','user:admin']),
  validateZodSchema(transactionParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await editTransaction(req.params);

    if (result && 'errorCode' in result) {
      res.status(404).json(result);
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

const validateUpdateTransaction = (req: Request, res: Response, next: NextFunction) => {
  const schema = updateTransactionPayloadValidator(req.params.transactionId);
  return validateZodSchema(schema, 'body')(req, res, next);
};
TransactionRoutes.put('/:transactionId', validateAccessToken, requireRoles(['user:treasuryManager','user:admin']),
  validateZodSchema(transactionParamValidator, 'params'),
  validateUpdateTransaction,
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await updateTransaction(req.params, req.body);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

TransactionRoutes.get('/detail/:transactionId', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(transactionParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await getTransaction(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result.data ?? result);
  }),
);

TransactionRoutes.delete('/:transactionId', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(transactionParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await deleteTransaction(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 202;
    res.status(status).json(result);
  }),
);

