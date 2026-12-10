import type { TAny, TDic } from '../types';
import * as functions from './functions';
export * from './functions';

type TFunctions = typeof functions[keyof typeof functions];
type ICallback = () => Promise<boolean>
export interface IValidator {
  [key: string]: TFunctions | any
}

const executeFun = async (fun: any, ...arg: any[]) => await fun(...arg);

export default class Validator {
  [key: string]: any
  private $inputValue: TAny[] = [];
  private $attribute: string = '';
  private $message: { [key: string]: any } = {};
  private $operation: Promise<any>[] = []
  private $manualIsValid?: boolean;

  constructor() {
    for (const [funName, fn] of Object.entries(functions)) {
      this[funName] = function (...parameter: any[]) {
        this.$operation.push(new Promise(async resolved => {
          const attribute = this.$attribute;
          if (parameter.length === 0) {
            // no error message
            const result = await executeFun(fn, this.$inputValue)
            resolved({ attribute, operationStatus: result, message: 'invalid' });
          }
          else if (parameter.length == 1) {
            // include message
            const msg: string = parameter[parameter.length - 1];
            const result = await executeFun(fn, this.$inputValue)
            resolved({ attribute, operationStatus: result, message: msg });
          }
          else {
            // include message and additional value
            const result = await executeFun(fn, ...[this.$inputValue, ...parameter]);
            const msg: string = parameter[parameter.length - 1];
            resolved({ attribute, operationStatus: result, message: msg });
          }
          //const result = await fn(this.$inputValue,)
        }));
        return this;
      }
    }
  }

  custom(callBack: ICallback, msg: string | null) {
    this.$operation.push(new Promise(async resolved => {
      const attribute = this.$attribute;
      const result: boolean = await callBack();
      resolved({ attribute, operationStatus: result, message: msg || 'invalid' });
    }));
    return this;
  }

  input(value: TAny[], attribute?: string): Validator {
    this.$attribute = attribute || '';
    this.$inputValue = value;
    return this;
  }

  async isValidate(): Promise<boolean> {
    await Promise.all(this.$operation).then((promiseValue: any) => {
      promiseValue.forEach((pv: { operationStatus: Boolean, message: string, attribute: string }) => {
        if (pv.operationStatus == false) {
          if (!(pv.attribute in this.$message)) {
            this.$message[pv.attribute] = []
          }
          (this.$message[pv.attribute] as Array<string>).push(pv.message);
        }
      });

    })
    return this.$manualIsValid !== false && Object.keys(this.$message).length === 0;
  }

  setValidate(tf: boolean): void {
    this.$manualIsValid = tf;
  }
  message(): TDic {
    return this.$message;
  }

  validate(input: TAny): void {
    console.log('It is supposed to implement in child class.')
  }
}

// export default Validator;

// usage and response
// Validator.isEmail() => true false;
// Validator.isPureString()=> true false;

// const { email, username } = input;

// result = {
//   isValidate: false,
//   message: {
//     password: [
//       'password is not pure string',
//       'passwrod is lower than 10'
//     ],
//     email: [
//       'email is not pure string',
//       'email is lower than 10',
//       'not allown'
//     ]
//   }
// }
