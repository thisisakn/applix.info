
import Validator from '@/core/validators';
export class LogInValidator extends Validator {
  async validate(input: any) {
    const { req: { body: { email, password } } } = input;

    this.input(email, 'email')
      .required('email is required')
      .isEmail('invalid email address.');

    this.input(password, 'password')
      .required('password is required')
      .minLength(6, 'Password should be at lease 6 characters')

    const result = await this.isValidate();

    if (!result) {
      throw {
        code: 400,
        // msg: this.message()
        msg:"Something is wrong"
      }
    }
    return this;
  }
}
