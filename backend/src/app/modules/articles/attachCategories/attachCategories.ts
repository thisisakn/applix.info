import Article, { IArticle } from '@/app/models/Article';
import { ICategory } from '@/app/models/Category';
import { ObjectId } from 'mongodb';
type TCategory = { categoryId: ObjectId }
interface IInput {
  _id: ObjectId,
  categories: TCategory[]
}
export default new class AttachCategories {
  async execute(input: IInput) {
    const { _id, categories } = input;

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
