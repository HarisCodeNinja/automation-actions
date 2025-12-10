import { Router, Request, Response, NextFunction } from 'express';
import asyncHandler from 'express-async-handler';
import { selectAuditTrail, selectBankAccount, selectCashPosition, selectCurrency, selectForecastDetail, selectForecastScenario, selectLegalEntity, selectShortTermDebt, selectShortTermInvestment, selectTransaction, selectUser } from './service';

export const LookupRoutes: Router = Router();


LookupRoutes.get('/audit-trail',
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectAuditTrail();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);
LookupRoutes.get('/bank-account',
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectBankAccount();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);
LookupRoutes.get('/cash-position',
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectCashPosition();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);
LookupRoutes.get('/currency',
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectCurrency();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);
LookupRoutes.get('/forecast-detail',
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectForecastDetail();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);
LookupRoutes.get('/forecast-scenario',
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectForecastScenario();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);
LookupRoutes.get('/legal-entity',
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectLegalEntity();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);
LookupRoutes.get('/short-term-debt',
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectShortTermDebt();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);
LookupRoutes.get('/short-term-investment',
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectShortTermInvestment();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);
LookupRoutes.get('/transaction',
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectTransaction();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);
LookupRoutes.get('/user',
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectUser();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);