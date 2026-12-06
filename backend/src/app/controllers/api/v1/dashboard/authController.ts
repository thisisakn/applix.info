import type { Request, Response } from 'express';
import { HTTP_STATUS_CODE, PEOPLE_ROLE } from '@/config';

import { Validate } from '@/core/decorators';

import LogIn, { LogInValidator } from '@/app/modules/auth/dashboard/LogIn';
export default class AuthController {

  @Validate<LogInValidator>(LogInValidator)
  static async dashboardLogin(req: Request, res: Response) {
    const { email, password } = req.body;
    const input = { email, password, loginType: PEOPLE_ROLE.DASHBOARD_USER };
    console.log('dashboardLogin',input)
    const result = await LogIn.execute(input);

    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

}