
import jwt from 'jsonwebtoken';
import { ObjectId } from 'mongodb';

import User from '@/app/models/User';
export { LogInValidator } from './LogIn.Validator';
import { HTTP_CONFIG, ERRORS, PEOPLE_ROLE } from '@/config';
const { JWT_KEY } = HTTP_CONFIG;
const { LOGIN_FAILED_ERROR } = ERRORS;

interface IUser { _id: ObjectId, email: string, position: string }
interface ICheckLogin { email: string, password: string, loginType: string }

export default class LogIn {
  static async execute<T extends Record<string, any>>(input: T) {
    const { email, password, loginType } = input;
    const instance = new LogIn();
    const user = await instance.checkLogin({ email, password, loginType });
    if (!user) throw LOGIN_FAILED_ERROR;

    const token: string = instance.generateToken({ _id: user._id, email: user.email, position: user.position }, loginType);

    return { token }
  }
  async checkLogin(input: ICheckLogin): Promise<IUser> {

    const { email, password, loginType } = input;
    const user: User = new User();

    const query = {
      email: email,
      password: password

    }
    return await user.find(query)
  }

  generateToken(user: IUser, loginType: string) {
    const usrObj = { userId: user._id, email: user.email, position: user.position, lt: loginType };

    let expiresIn: string = '';
    if (loginType == PEOPLE_ROLE.DASHBOARD_USER) { // for dashboard
      expiresIn = '1h'
    }
    else if (loginType == PEOPLE_ROLE.AUTHOR) { // for author
      expiresIn = '5h'
    }
    else if (loginType == PEOPLE_ROLE.USER) { // for user
      expiresIn = '365d'
    }
    const token = jwt.sign(usrObj, JWT_KEY, { expiresIn: expiresIn });

    return token;
  }
}
