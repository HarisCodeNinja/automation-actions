import { Router, Request, Response, NextFunction } from 'express';
import asyncHandler from 'express-async-handler';
import { validateZodSchema } from '../../middleware/zodValidation';
import { validateAccessToken, requireRoles } from '../../helper/auth';
import {currencyQueryValidator, createCurrencyPayloadValidator, updateCurrencyPayloadValidator, currencyParamValidator} from './validation';
import {fetchCurrencyList, selectCurrency, addCurrency, editCurrency, updateCurrency, getCurrency, deleteCurrency} from './service';
import { QueryCurrencyInput } from './types';


export const CurrencyRoutes: Router = Router();

CurrencyRoutes.get('/', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(currencyQueryValidator, 'query'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await fetchCurrencyList(req.query as unknown as QueryCurrencyInput);
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

CurrencyRoutes.get('/select', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectCurrency();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

CurrencyRoutes.post('/', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(createCurrencyPayloadValidator, 'body'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await addCurrency(req.body);
    const status = (result as any).statusCode || 201;
    res.status(status).json(result);
  }),
);

CurrencyRoutes.get('/:currencyId', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(currencyParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await editCurrency(req.params);

    if (result && 'errorCode' in result) {
      res.status(404).json(result);
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

const validateUpdateCurrency = (req: Request, res: Response, next: NextFunction) => {
  const schema = updateCurrencyPayloadValidator(req.params.currencyId);
  return validateZodSchema(schema, 'body')(req, res, next);
};
CurrencyRoutes.put('/:currencyId', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(currencyParamValidator, 'params'),
  validateUpdateCurrency,
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await updateCurrency(req.params, req.body);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

CurrencyRoutes.get('/detail/:currencyId', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(currencyParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await getCurrency(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result.data ?? result);
  }),
);

CurrencyRoutes.delete('/:currencyId', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(currencyParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await deleteCurrency(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 202;
    res.status(status).json(result);
  }),
);

