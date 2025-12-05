import Category, { ICategory } from '@/app/models/Category';
// export { RegistrationValidator } from '@/app/modules/author/register/register.validator';

interface IInput {
  name: string
}
export default new class GetCategoryByName {
  async execute(input: IInput) {
    const { name } = input;
    return await (new Category()).find({ name: { $regex: new RegExp(`^${name}$`, 'i') } });

  }
}
