import Category, { ICategory } from '@/app/models/category.models';
// export { RegistrationValidator } from '@/app/modules/author/register/register.validator';

class SaveCategory<T extends Record<string, any>> {
  async execute(input: T) {
    const { _id, name, description, meta, parent_id } = input;

    const data: T = {
      name, description, meta, parent_id
    } as any as T
    const category = new Category();
    return await _id ?
      category.update<ICategory>(data as any as ICategory, _id)
      :
      category.save<ICategory>(data as any as ICategory);
  }
}

export default new SaveCategory();