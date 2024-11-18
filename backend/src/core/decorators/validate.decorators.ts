import Validator from '@/core/validators';

export const Validate = <T extends Validator>(callBack: { new(): T }) => {
  return (target: any, props: string, descriptor: PropertyDescriptor) => {
    const original = descriptor.value;
    descriptor.value = async function (...args: any[]) {
      const validator = new callBack();
      await validator.validate(args[1]);
      return original.apply(this, args);
    }
  }
}
