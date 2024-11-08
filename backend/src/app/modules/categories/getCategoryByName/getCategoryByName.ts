import Category, { ICategory } from '@/app/models/category.models';
// export { RegistrationValidator } from '@/app/modules/author/register/register.validator';

interface IInput {
  name: string
}
class GetCategoryByName {
  async execute(input: IInput) {
    const { name } = input;
    return await (new Category({} as any as ICategory)).find({ name: name });

  }
}

export default new GetCategoryByName();
