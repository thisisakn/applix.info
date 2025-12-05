import Category, { ICategory } from '@/app/models/Category';
interface IProps {
  pageAt?: number,
  searchWord?: string,
  feature?: boolean,
  limit?: number,
  orderBy?: string,
  forThisMonth?: boolean,
}

export default new class GetCategoryListPagination {
  async execute(input: IProps) {
    console.log('input', input)
    const data = await (new Category()).getAll({});
    return { data };
  }
}
