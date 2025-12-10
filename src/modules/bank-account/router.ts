import { Router, Request, Response, NextFunction } from 'express';
import asyncHandler from 'express-async-handler';
import { validateZodSchema } from '../../middleware/zodValidation';
import { validateAccessToken, requireRoles } from '../../helper/auth';
import {bankAccountQueryValidator, createBankAccountPayloadValidator, updateBankAccountPayloadValidator, bankAccountParamValidator} from './validation';
import {fetchBankAccountList, selectBankAccount, addBankAccount, editBankAccount, updateBankAccount, getBankAccount, deleteBankAccount} from './service';
import { QueryBankAccountInput } from './types';


export const BankAccountRoutes: Router = Router();

BankAccountRoutes.get('/', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(bankAccountQueryValidator, 'query'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await fetchBankAccountList(req.query as unknown as QueryBankAccountInput);
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

BankAccountRoutes.get('/select', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectBankAccount();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

BankAccountRoutes.post('/', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(createBankAccountPayloadValidator, 'body'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await addBankAccount(req.body);
    const status = (result as any).statusCode || 201;
    res.status(status).json(result);
  }),
);

BankAccountRoutes.get('/:bankAccountId', validateAccessToken, requireRoles(['user:treasuryManager','user:admin']),
  validateZodSchema(bankAccountParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await editBankAccount(req.params);

    if (result && 'errorCode' in result) {
      res.status(404).json(result);
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

const validateUpdateBankAccount = (req: Request, res: Response, next: NextFunction) => {
  const schema = updateBankAccountPayloadValidator(req.params.bankAccountId);
  return validateZodSchema(schema, 'body')(req, res, next);
};
BankAccountRoutes.put('/:bankAccountId', validateAccessToken, requireRoles(['user:treasuryManager','user:admin']),
  validateZodSchema(bankAccountParamValidator, 'params'),
  validateUpdateBankAccount,
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await updateBankAccount(req.params, req.body);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

BankAccountRoutes.get('/detail/:bankAccountId', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(bankAccountParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await getBankAccount(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result.data ?? result);
  }),
);

BankAccountRoutes.delete('/:bankAccountId', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(bankAccountParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await deleteBankAccount(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 202;
    res.status(status).json(result);
  }),
);

