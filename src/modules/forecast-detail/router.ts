import { Router, Request, Response, NextFunction } from 'express';
import asyncHandler from 'express-async-handler';
import { validateZodSchema } from '../../middleware/zodValidation';
import { validateAccessToken, requireRoles } from '../../helper/auth';
import {forecastDetailQueryValidator, createForecastDetailPayloadValidator, updateForecastDetailPayloadValidator, forecastDetailParamValidator} from './validation';
import {fetchForecastDetailList, selectForecastDetail, addForecastDetail, editForecastDetail, updateForecastDetail, getForecastDetail, deleteForecastDetail} from './service';
import { QueryForecastDetailInput } from './types';


export const ForecastDetailRoutes: Router = Router();

ForecastDetailRoutes.get('/', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(forecastDetailQueryValidator, 'query'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await fetchForecastDetailList(req.query as unknown as QueryForecastDetailInput);
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

ForecastDetailRoutes.get('/select', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectForecastDetail();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

ForecastDetailRoutes.post('/', validateAccessToken, requireRoles(['user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(createForecastDetailPayloadValidator, 'body'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await addForecastDetail(req.body);
    const status = (result as any).statusCode || 201;
    res.status(status).json(result);
  }),
);

ForecastDetailRoutes.get('/:forecastDetailId', validateAccessToken, requireRoles(['user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(forecastDetailParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await editForecastDetail(req.params);

    if (result && 'errorCode' in result) {
      res.status(404).json(result);
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

ForecastDetailRoutes.put('/:forecastDetailId', validateAccessToken, requireRoles(['user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(forecastDetailParamValidator, 'params'),
  validateZodSchema(updateForecastDetailPayloadValidator, 'body'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await updateForecastDetail(req.params, req.body);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

ForecastDetailRoutes.get('/detail/:forecastDetailId', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(forecastDetailParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await getForecastDetail(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result.data ?? result);
  }),
);

ForecastDetailRoutes.delete('/:forecastDetailId', validateAccessToken, requireRoles(['user:treasuryManager','user:admin']),
  validateZodSchema(forecastDetailParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await deleteForecastDetail(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 202;
    res.status(status).json(result);
  }),
);

