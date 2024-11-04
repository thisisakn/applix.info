import type { TAny, TDic } from '../types';
import * as functions from './functions';
export * from './functions';

type TFunctions = typeof functions[keyof typeof functions];

export interface IValidator {
  [key: string]: TFunctions | any
}

const executeFun = async (fun: any, ...arg: any[]) => await fun(...arg);

export default class Validator {
  [key: string]: any
  private $inputValue: TAny[] = [];
  private $attribute: string = '';
  private $message: { [key: string]: any } = {};
  private $isValidate: boolean = true;
  private $operation: Promise<any>[] = []

  constructor() {
    for (const [funName, fn] of Object.entries(functions)) {
      console.log('funName, fn', funName, fn)
      this[funName] = function (...parameter: any[]) {
        console.log('funName,parameter', funName, parameter)
        this.$operation.push(new Promise(async resolved => {
          const attribute = this.$attribute;
          if (parameter.length === 0 || parameter.length === 1) {
            // no error message
            const result = await executeFun(fn, this.$inputValue)
            resolved({ attribute, operationStatus: result, message: 'this is no error message' });
          }
          // else if (parameter.length == 1) {
          //   // include message
          //   const result = await executeFun(fn, this.$inputValue)
          //   resolved({ operationStatus: result, message: 'this is no error message' });
          // }
          else {
            // include message and additional value
            const result = await executeFun(fn, ...[this.$inputValue, ...parameter]);
            resolved({ attribute, operationStatus: result, message: 'haha' });
          }
          //const result = await fn(this.$inputValue,)
        }));
        return this;
      }
    }
  }

  custom() {

  }

  input(value: TAny[], attribute?: string): Validator {
    this.$attribute = attribute || '';
    this.$inputValue = value;
    return this;
  }

  async isValidate(): Promise<boolean> {
    console.log('operations', this.$operation);
    this.$operation
    await Promise.all(this.$operation).then((promiseValue: any) => {
      console.log('promiseValue', promiseValue)
      promiseValue.forEach((pv: { operationStatus: Boolean, message: string, attribute: string }) => {
        if (pv.operationStatus == false) {
          console.log('msg=>>>>>', pv.operationStatus)
          // this.$isValidate = false;
          // this.$isValidate = false;
          // this.setValidate(false)
          if (!(pv.attribute in this.$message)) {
            this.$message[pv.attribute] = []
          }
          (this.$message[pv.attribute] as Array<string>).push(pv.message);
        }
      });

    })
    console.log('this.$message', this.$message)
    return Object.keys(this.$message).length === 0;
  }

  setValidate(tf: boolean): void {
    this.$isValidate = tf;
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
