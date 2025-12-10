import { Router, Request, Response, NextFunction } from 'express';
import asyncHandler from 'express-async-handler';
import { validateZodSchema } from '../../middleware/zodValidation';
import { validateAccessToken, requireRoles } from '../../helper/auth';
import {legalEntityQueryValidator, createLegalEntityPayloadValidator, updateLegalEntityPayloadValidator, legalEntityParamValidator} from './validation';
import {fetchLegalEntityList, selectLegalEntity, addLegalEntity, editLegalEntity, updateLegalEntity, getLegalEntity, deleteLegalEntity} from './service';
import { QueryLegalEntityInput } from './types';


export const LegalEntityRoutes: Router = Router();

LegalEntityRoutes.get('/', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(legalEntityQueryValidator, 'query'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await fetchLegalEntityList(req.query as unknown as QueryLegalEntityInput);
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

LegalEntityRoutes.get('/select', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await selectLegalEntity();
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

LegalEntityRoutes.post('/', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(createLegalEntityPayloadValidator, 'body'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await addLegalEntity(req.body);
    const status = (result as any).statusCode || 201;
    res.status(status).json(result);
  }),
);

LegalEntityRoutes.get('/:legalEntityId', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(legalEntityParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await editLegalEntity(req.params);

    if (result && 'errorCode' in result) {
      res.status(404).json(result);
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

const validateUpdateLegalEntity = (req: Request, res: Response, next: NextFunction) => {
  const schema = updateLegalEntityPayloadValidator(req.params.legalEntityId);
  return validateZodSchema(schema, 'body')(req, res, next);
};
LegalEntityRoutes.put('/:legalEntityId', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(legalEntityParamValidator, 'params'),
  validateUpdateLegalEntity,
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await updateLegalEntity(req.params, req.body);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

LegalEntityRoutes.get('/detail/:legalEntityId', validateAccessToken, requireRoles(['user:financeController','user:treasuryManager','user:treasuryAnalyst','user:admin']),
  validateZodSchema(legalEntityParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await getLegalEntity(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 200;
    res.status(status).json(result.data ?? result);
  }),
);

LegalEntityRoutes.delete('/:legalEntityId', validateAccessToken, requireRoles(['user:admin']),
  validateZodSchema(legalEntityParamValidator, 'params'),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const result = await deleteLegalEntity(req.params);

    if (result.isError) {
      res.status(404).json(result);
			return;
    }

    const status = (result as any).statusCode || 202;
    res.status(status).json(result);
  }),
);

