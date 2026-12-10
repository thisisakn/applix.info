
import Validator, { IValidator } from '@/core/validators';

describe('src / core / validators / index', () => {

  beforeEach(() => {
    jest.clearAllMocks();
  })
  afterEach(() => {
    jest.clearAllMocks();
  });
  it('Test validate function, it should execute when inherient object does not implement validate method', () => {
    // GIVEN
    class TestValidator extends Validator {

    }
    const testValidator = new TestValidator();
    const spyValidatorValidate = jest.spyOn(Validator.prototype, 'validate');
    const spyConsoleLog = jest.spyOn(console, 'log');

    // WHEN
    testValidator.validate(null);

    // THEN
    expect(spyValidatorValidate).toHaveBeenCalledTimes(1);
    expect(spyConsoleLog).toHaveBeenCalledWith('It is supposed to implement in child class.');
  });

  it('Tests validate function, isValidate function should response true', async () => {
    // GIVEN
    const input = { req: { body: { username: 'username', password: 'password', email: 'email@email.com' } } };


    const spyValidatorValidate = jest.spyOn(Validator.prototype, 'validate');
    // const spyConsoleLog = jest.spyOn(console, 'log');

    // WHEN
    class TestValidator extends Validator {
      async validate(input: any) {
        const { req: { body: { username, password, email } } } = input;

        this.input(username, 'username')
          .isPureString('it is not pure')
          .minLength(3, 'min value must be 3')
          .maxLength(10, 'mix value must be 20')
          .required();

        this.input(password, 'password')
          .isPureString()
          .minLength(6, 'min value must be 6')
          .required('hay ');

        this.input(email, 'email')
          .isEmail('Invalid Email address');

        if (!(await this.isValidate())) {
          throw {
            code: 400,
            msg: this.message()
          }
        }
        return this;
      }
    }
    const testValidator = new TestValidator();
    const process = await testValidator.validate(input);

    // THEN
    console.error('testValidator', testValidator)
    // expect(process().message()).toEqual({});
    // await expect(process.message()).resolves.toBe({})
    expect(await process.isValidate()).toEqual(true)
    expect(spyValidatorValidate).toHaveBeenCalledTimes(0);
    // expect(spyConsoleLog).toHaveBeenCalledWith('It is supposed to implement in child class.');
  });
});
