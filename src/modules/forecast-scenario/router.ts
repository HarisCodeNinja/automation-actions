import { Router, Request, Response, NextFunction } from 'express';
import asyncHandler from 'express-async-handler';
import { validateZodSchema } from '../../middleware/zodValidation';
import { validateAccessToken, requireRoles } from '../../helper/auth';
import {forecastScenarioQueryValidator, createForecastScenarioPayloadValidator, updateForecastScenarioPayloadValidator, forecastScenarioParamValidator} from './validation';
import {fetchForecastScenarioList, selectForecastScenario, addForecastScenario, editForecastScenario, updateForecastScenario, getForecastScenario, deleteForecastScenario} from './service';
import { QueryForecastScenarioInput } from './types';


export const ForecastScenarioRoutes: Router = Router();

ForecastScenarioRoutes.get('/', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(forecastScenarioQueryValidator, 'query'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await fetchForecastScenarioList(req.query as unknown as QueryForecastScenarioInput);
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

ForecastScenarioRoutes.get('/select', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectForecastScenario();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

ForecastScenarioRoutes.post('/', validateAccessToken, requireRoles(['user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(createForecastScenarioPayloadValidator, 'body'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await addForecastScenario(req.body);
    const status = (result as any).statusCode || 201;
    res.status(status).json(result);
  }),
);

ForecastScenarioRoutes.get('/:forecastScenarioId', validateAccessToken, requireRoles(['user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(forecastScenarioParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await editForecastScenario(req.params);

    if (result && 'errorCode' in result) {
      res.status(404).json(result);
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

const validateUpdateForecastScenario = (req: Request, res: Response, next: NextFunction) => {
  const schema = updateForecastScenarioPayloadValidator(req.params.forecastScenarioId);
  return validateZodSchema(schema, 'body')(req, res, next);
};
ForecastScenarioRoutes.put('/:forecastScenarioId', validateAccessToken, requireRoles(['user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(forecastScenarioParamValidator, 'params'),
  validateUpdateForecastScenario,
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await updateForecastScenario(req.params, req.body);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

ForecastScenarioRoutes.get('/detail/:forecastScenarioId', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(forecastScenarioParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await getForecastScenario(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result.data ?? result);
  }),
);

ForecastScenarioRoutes.delete('/:forecastScenarioId', validateAccessToken, requireRoles(['user:treasuryManager','user:admin']),
  validateZodSchema(forecastScenarioParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await deleteForecastScenario(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 202;
    res.status(status).json(result);
  }),
);

