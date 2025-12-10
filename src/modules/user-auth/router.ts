import { Router, Request, Response, NextFunction } from 'express';
import asyncHandler from 'express-async-handler';
import jwt from 'jsonwebtoken';
import { validateZodSchema } from '../../middleware/zodValidation';

import {
  userLoginValidation,
  userRegisterValidation,
  userProfileUpdateValidation,
  userForgotPasswordValidation,
  userResetPasswordValidation,
  userChangePasswordValidation,
  userRefreshTokenValidation
} from './validation';

import {
  loginUser,
  registerUser,
  resetUserPasswords,
  fetchUserProfile,
  updateUserProfile,
  forgotUserPassword,
  resetUserPassword,
  changeUserPassword,
  refreshUserToken
} from './service';

import { validateAccessToken } from '../../helper/auth';

export const UserAuthRoutes: Router = Router();

UserAuthRoutes.post('/login',
  validateZodSchema(userLoginValidation, 'body'),
  asyncHandler(async (req, res) => {
    const { email, password } = req.body as { email: string; password: string };
    const result = await loginUser(email, password);
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

UserAuthRoutes.post('/register',
  validateZodSchema(userRegisterValidation, 'body'),
  asyncHandler(async (req, res) => {
    const result = await registerUser(req.body as any);
    const status = (result as any).statusCode || 201;
    res.status(status).json(result);
  }),
);

UserAuthRoutes.post('/reset-passwords',
  asyncHandler(async (_req, res) => {
    const data = await resetUserPasswords();
    res.json(data);
  }),
);

UserAuthRoutes.get('/profile',
  validateAccessToken,
  asyncHandler(async (req, res) => {
    const userId = (req as any).user?.userId;
    const result = await fetchUserProfile(userId);
    const status = (result as any).statusCode || 200;
    res.status(status).json(result.data ?? result);
  }),
);

const validateUpdateUserProfile = (req: Request, res: Response, next: NextFunction) => {
  const userId = (req as any).user?.userId;
  const schema = userProfileUpdateValidation(userId);
  return validateZodSchema(schema, 'body')(req, res, next);
};
UserAuthRoutes.put('/profile',
  validateAccessToken,
  validateUpdateUserProfile,
  asyncHandler(async (req, res) => {
    const userId = (req as any).user?.userId;

    const result = await updateUserProfile(userId, req.body as any);
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

UserAuthRoutes.post('/forgot-password',
  validateZodSchema(userForgotPasswordValidation, 'body'),
  asyncHandler(async (req, res) => {
    const { email } = req.body;
    const result = await forgotUserPassword(email);
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

UserAuthRoutes.post('/reset-password',
  validateZodSchema(userResetPasswordValidation, 'body'),
  asyncHandler(async (req, res) => {
    const { token, newPassword } = req.body;
    const result = await resetUserPassword(token, newPassword);
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

UserAuthRoutes.put('/change-password',
  validateAccessToken,
  validateZodSchema(userChangePasswordValidation, 'body'),
  asyncHandler(async (req, res) => {
    const userId = (req as any).user?.userId;
    const { currentPassword, newPassword } = req.body;
    const result = await changeUserPassword(userId, currentPassword, newPassword);
    const status = (result as any).statusCode || 200;
    res.status(status).json(result);
  }),
);

UserAuthRoutes.post('/refresh-token',
  validateZodSchema(userRefreshTokenValidation, 'body'),
  asyncHandler(async (req, res) => {
    const { refreshToken } = req.body as { refreshToken: string };

    try {
      const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET as string) as { userId: string };
      const userId = decoded.userId;

      const result = await refreshUserToken(userId);
      const status = (result as any).statusCode || 200;
      res.status(status).json(result);
    } catch (error: any) {
      if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
        res.status(401).json({ message: 'Invalid or expired refresh token' });
        return;
      }
      res.status(500).json({ message: 'Internal server error' });
      return;
    }
  }),
);