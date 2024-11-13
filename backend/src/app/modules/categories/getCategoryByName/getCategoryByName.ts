import Category, { ICategory } from '@/app/models/Category.models';
// export { RegistrationValidator } from '@/app/modules/author/register/register.validator';

interface IInput {
  name: string
}
class GetCategoryByName {
  async execute(input: IInput) {
    const { name } = input;
    return await (new Category()).find({ name: { $regex: new RegExp(`^${name}$`, 'i') } });

  }
}

export default new GetCategoryByName();
