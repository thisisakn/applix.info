// import Article, { IArticle } from '@/app/models/article.models';
// import { ObjectId } from 'mongodb';
import jwt from 'jsonwebtoken';
import { ObjectId } from 'mongodb';

import User from '@/app/models/User.models';
export { LogInValidator } from './LogIn.Validator';
import { HTTP_CONFIG, ERRORS } from '@/config';
const { JWT_KEY } = HTTP_CONFIG;
const { LOGIN_FAILED_ERROR } = ERRORS;

interface IUser { _id: ObjectId, email: string, position: string }
interface ICheckLogin { email: string, password: string }

export default class LogIn {
  static async execute<T extends Record<string, any>>(input: T) {
    const { email, password } = input;
    const instance = new LogIn();
    const user = await instance.checkLogin({ email, password });
    if (!user) throw LOGIN_FAILED_ERROR;

    const token: string = instance.generateToken({ _id: user._id, email: user.email, position: user.position });

    return { token }
  }
  async checkLogin(input: ICheckLogin): Promise<IUser> {

    const { email, password } = input;
    const user: User = new User();

    const query = {
      email: email,
      password: password

    }
    return await user.find(query)
  }

  generateToken(user: IUser) {
    const usrObj = { userId: user._id, email: user.email, position: user.position };
    const token = jwt.sign(usrObj, JWT_KEY, { expiresIn: '1h' });

    return token;
  }
}
