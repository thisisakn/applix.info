import type { Response, Request, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

import { HTTP_CONFIG } from '@/config';
import { ERRORS, PEOPLE_ROLE } from '@/config/constants';

const { JWT_KEY } = HTTP_CONFIG;
const { FORBIDDEN_ERROR } = ERRORS;
const { DASHBOARD_USER } = PEOPLE_ROLE;


export const isDashboardUser = (req: Request, res: Response, next: NextFunction) => {

  console.log('req.headers', req.headers)
  const token = req.headers['authorization'] as any as string;
  if (!token) throw FORBIDDEN_ERROR;

  type TAuth = {
    userId: string,
    email: string,
    position: string,
    lt: string,
    iat: number,
    exp: number
  }
  jwt.verify(token, JWT_KEY, function (err, auth) {
    if (err) throw FORBIDDEN_ERROR;
    const { lt } = auth as TAuth;
    if (lt !== DASHBOARD_USER) throw FORBIDDEN_ERROR;
    console.log('auth', auth)
    next();
  })
}
