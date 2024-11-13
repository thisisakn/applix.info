import Article, { IArticle } from '@/app/models/Article.models';
import { ICategory } from '@/app/models/Category.models';
import { ObjectId } from 'mongodb';
// export { RegistrationValidator } from '@/app/modules/author/register/register.validator';

type TCategory = { categoryId: ObjectId }
interface IInput {
  _id: ObjectId,
  categories: TCategory[]
}
class AttachCategories {
  async execute(input: IInput) {
    const { _id, categories } = input;

    // type TCategory = { categoryId: ObjectId }
    type TData = {
      categories: TCategory[]
    }
    const data: TData = {
      categories: categories.map((category: TCategory) => ({ categoryId: new ObjectId(category.categoryId) }))
    }
    const article = new Article();
    return article.update<IArticle>(data as any as IArticle, _id)
  }
}

export default new AttachCategories();