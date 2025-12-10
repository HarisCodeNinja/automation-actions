import { Router, Request, Response, NextFunction } from 'express';
import asyncHandler from 'express-async-handler';
import { validateZodSchema } from '../../middleware/zodValidation';
import { validateAccessToken, requireRoles } from '../../helper/auth';
import {cashPositionQueryValidator, createCashPositionPayloadValidator, updateCashPositionPayloadValidator, cashPositionParamValidator} from './validation';
import {fetchCashPositionList, selectCashPosition, addCashPosition, editCashPosition, updateCashPosition, getCashPosition, deleteCashPosition} from './service';
import { QueryCashPositionInput } from './types';


export const CashPositionRoutes: Router = Router();

CashPositionRoutes.get('/', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(cashPositionQueryValidator, 'query'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await fetchCashPositionList(req.query as unknown as QueryCashPositionInput);
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

CashPositionRoutes.get('/select', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectCashPosition();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

CashPositionRoutes.post('/', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(createCashPositionPayloadValidator, 'body'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await addCashPosition(req.body);
    const status = (result as any).statusCode || 201;
    res.status(status).json(result);
  }),
);

CashPositionRoutes.get('/:cashPositionId', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(cashPositionParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await editCashPosition(req.params);

    if (result && 'errorCode' in result) {
      res.status(404).json(result);
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

const validateUpdateCashPosition = (req: Request, res: Response, next: NextFunction) => {
  const schema = updateCashPositionPayloadValidator(req.params.cashPositionId);
  return validateZodSchema(schema, 'body')(req, res, next);
};
CashPositionRoutes.put('/:cashPositionId', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(cashPositionParamValidator, 'params'),
  validateUpdateCashPosition,
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await updateCashPosition(req.params, req.body);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

CashPositionRoutes.get('/detail/:cashPositionId', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(cashPositionParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await getCashPosition(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result.data ?? result);
  }),
);

CashPositionRoutes.delete('/:cashPositionId', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(cashPositionParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await deleteCashPosition(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 202;
    res.status(status).json(result);
  }),
);

