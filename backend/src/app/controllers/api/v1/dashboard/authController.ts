import type { Request, Response } from 'express';
import { HTTP_STATUS_CODE } from '@/config';

import { Validate } from '@/core/decorators';

import LogIn, { LogInValidator } from '@/app/modules/auth/dashboard/LogIn';
export default class AuthController {

  @Validate<LogInValidator>(LogInValidator)
  static async login(req: Request, res: Response) {
    const { email, password } = req.body;
    const input = { email, password };

    const result = await LogIn.execute(input);

    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

}