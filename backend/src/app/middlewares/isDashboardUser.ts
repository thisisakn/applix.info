import type { Response, Request, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

import { HTTP_CONFIG } from '@/config';
import { ERRORS } from '@/config/constants';

const { JWT_KEY } = HTTP_CONFIG;
const { FORBIDDEN_ERROR } = ERRORS;


export const isDashboardUser = (req: Request, res: Response, next: NextFunction) => {

  console.log('req.headers', req.headers)
  const token = req.headers['authorization'] as any as string;
  if (!token) throw FORBIDDEN_ERROR;

  jwt.verify(token, JWT_KEY, function (err, auth) {
    if (err) throw FORBIDDEN_ERROR;
    next();
  })
}
