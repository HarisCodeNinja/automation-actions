import { Router, Request, Response, NextFunction } from 'express';
import asyncHandler from 'express-async-handler';
import { validateZodSchema } from '../../middleware/zodValidation';
import { validateAccessToken, requireRoles } from '../../helper/auth';
import {auditTrailQueryValidator, createAuditTrailPayloadValidator, updateAuditTrailPayloadValidator, auditTrailParamValidator} from './validation';
import {fetchAuditTrailList, selectAuditTrail, addAuditTrail, editAuditTrail, updateAuditTrail, getAuditTrail, deleteAuditTrail} from './service';
import { QueryAuditTrailInput } from './types';


export const AuditTrailRoutes: Router = Router();

AuditTrailRoutes.get('/', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(auditTrailQueryValidator, 'query'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await fetchAuditTrailList(req.query as unknown as QueryAuditTrailInput);
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

AuditTrailRoutes.get('/select', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectAuditTrail();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

AuditTrailRoutes.post('/', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(createAuditTrailPayloadValidator, 'body'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
		const ipAddress = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || req.socket.remoteAddress || (req as any).ip || undefined;
    const result = await addAuditTrail(req.body, ipAddress);
    const status = (result as any).statusCode || 201;
    res.status(status).json(result);
  }),
);

AuditTrailRoutes.get('/:auditTrailId', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(auditTrailParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await editAuditTrail(req.params);

    if (result && 'errorCode' in result) {
      res.status(404).json(result);
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

AuditTrailRoutes.put('/:auditTrailId', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(auditTrailParamValidator, 'params'),
  validateZodSchema(updateAuditTrailPayloadValidator, 'body'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await updateAuditTrail(req.params, req.body);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

AuditTrailRoutes.get('/detail/:auditTrailId', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(auditTrailParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await getAuditTrail(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result.data ?? result);
  }),
);

AuditTrailRoutes.delete('/:auditTrailId', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(auditTrailParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await deleteAuditTrail(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 202;
    res.status(status).json(result);
  }),
);

