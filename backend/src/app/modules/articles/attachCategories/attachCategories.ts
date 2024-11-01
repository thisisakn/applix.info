import Article, { IArticle } from '@/app/models/article.models';
import { ObjectId } from 'mongodb';
// export { RegistrationValidator } from '@/app/modules/author/register/register.validator';

class AttachCategories<T extends Record<string, any>> {
  async execute(input: T) {
    const { _id, categories } = input;

    type TCategory = { categoryId: string }
    const data: T = {
      categories: categories.map((category: TCategory) => ({ categoryId: new ObjectId(category.categoryId) }))
    } as any as T
    const article = new Article(data as any as IArticle);
    console.log('_id', _id)
    return article.update(data as any as IArticle, _id)
  }
}

export default new AttachCategories();