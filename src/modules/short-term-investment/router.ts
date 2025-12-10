import { Router, Request, Response, NextFunction } from 'express';
import asyncHandler from 'express-async-handler';
import { validateZodSchema } from '../../middleware/zodValidation';
import { validateAccessToken, requireRoles } from '../../helper/auth';
import {shortTermInvestmentQueryValidator, createShortTermInvestmentPayloadValidator, updateShortTermInvestmentPayloadValidator, shortTermInvestmentParamValidator} from './validation';
import {fetchShortTermInvestmentList, selectShortTermInvestment, addShortTermInvestment, editShortTermInvestment, updateShortTermInvestment, getShortTermInvestment, deleteShortTermInvestment} from './service';
import { QueryShortTermInvestmentInput } from './types';


export const ShortTermInvestmentRoutes: Router = Router();

ShortTermInvestmentRoutes.get('/', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(shortTermInvestmentQueryValidator, 'query'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await fetchShortTermInvestmentList(req.query as unknown as QueryShortTermInvestmentInput);
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

ShortTermInvestmentRoutes.get('/select', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectShortTermInvestment();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

ShortTermInvestmentRoutes.post('/', validateAccessToken, requireRoles(['user:treasuryManager','user:admin']),
  validateZodSchema(createShortTermInvestmentPayloadValidator, 'body'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await addShortTermInvestment(req.body);
    const status = (result as any).statusCode || 201;
    res.status(status).json(result);
  }),
);

ShortTermInvestmentRoutes.get('/:investmentId', validateAccessToken, requireRoles(['user:treasuryManager','user:admin']),
  validateZodSchema(shortTermInvestmentParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await editShortTermInvestment(req.params);

    if (result && 'errorCode' in result) {
      res.status(404).json(result);
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

ShortTermInvestmentRoutes.put('/:investmentId', validateAccessToken, requireRoles(['user:treasuryManager','user:admin']),
  validateZodSchema(shortTermInvestmentParamValidator, 'params'),
  validateZodSchema(updateShortTermInvestmentPayloadValidator, 'body'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await updateShortTermInvestment(req.params, req.body);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

ShortTermInvestmentRoutes.get('/detail/:investmentId', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(shortTermInvestmentParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await getShortTermInvestment(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result.data ?? result);
  }),
);

ShortTermInvestmentRoutes.delete('/:investmentId', validateAccessToken, requireRoles(['user:treasuryManager','user:admin']),
  validateZodSchema(shortTermInvestmentParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await deleteShortTermInvestment(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 202;
    res.status(status).json(result);
  }),
);

