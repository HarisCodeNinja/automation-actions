import { Router, Request, Response, NextFunction } from 'express';
import asyncHandler from 'express-async-handler';
import { validateZodSchema } from '../../middleware/zodValidation';
import { validateAccessToken, requireRoles } from '../../helper/auth';
import {shortTermDebtQueryValidator, createShortTermDebtPayloadValidator, updateShortTermDebtPayloadValidator, shortTermDebtParamValidator} from './validation';
import {fetchShortTermDebtList, selectShortTermDebt, addShortTermDebt, editShortTermDebt, updateShortTermDebt, getShortTermDebt, deleteShortTermDebt} from './service';
import { QueryShortTermDebtInput } from './types';


export const ShortTermDebtRoutes: Router = Router();

ShortTermDebtRoutes.get('/', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(shortTermDebtQueryValidator, 'query'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await fetchShortTermDebtList(req.query as unknown as QueryShortTermDebtInput);
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

ShortTermDebtRoutes.get('/select', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectShortTermDebt();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

ShortTermDebtRoutes.post('/', validateAccessToken, requireRoles(['user:treasuryManager','user:admin']),
  validateZodSchema(createShortTermDebtPayloadValidator, 'body'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await addShortTermDebt(req.body);
    const status = (result as any).statusCode || 201;
    res.status(status).json(result);
  }),
);

ShortTermDebtRoutes.get('/:debtId', validateAccessToken, requireRoles(['user:treasuryManager','user:admin']),
  validateZodSchema(shortTermDebtParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await editShortTermDebt(req.params);

    if (result && 'errorCode' in result) {
      res.status(404).json(result);
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

ShortTermDebtRoutes.put('/:debtId', validateAccessToken, requireRoles(['user:treasuryManager','user:admin']),
  validateZodSchema(shortTermDebtParamValidator, 'params'),
  validateZodSchema(updateShortTermDebtPayloadValidator, 'body'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await updateShortTermDebt(req.params, req.body);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

ShortTermDebtRoutes.get('/detail/:debtId', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(shortTermDebtParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await getShortTermDebt(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result.data ?? result);
  }),
);

ShortTermDebtRoutes.delete('/:debtId', validateAccessToken, requireRoles(['user:treasuryManager','user:admin']),
  validateZodSchema(shortTermDebtParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await deleteShortTermDebt(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 202;
    res.status(status).json(result);
  }),
);

