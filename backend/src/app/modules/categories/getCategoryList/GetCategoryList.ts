import Category, { ICategory } from '@/app/models/Category.models';
// export { RegistrationValidator } from '@/app/modules/author/register/register.validator';

class GetCategoryList {
  async execute() {
    // const { _id, name, description, meta, parent_id } = input;

    //   const data: T = {
    //     name, description, meta, parent_id
    //   } as any as T
    //   const category = new Category(data as any as ICategory);
    //   return await _id ?
    //     category.update(data as any as ICategory, _id)
    //     :
    //     category.save(data as any as ICategory);
    // }
    const data = await (new Category()).getAll({});
    return { data }

  }
}

export default new GetCategoryList();
