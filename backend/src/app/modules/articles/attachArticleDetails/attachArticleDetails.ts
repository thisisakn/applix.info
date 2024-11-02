import Article, { IArticle } from '@/app/models/article.models';
import { ObjectId } from 'mongodb';
// export { RegistrationValidator } from '@/app/modules/author/register/register.validator';

class AttachArticleDetails<T extends Record<string, any>> {
  async execute(input: T) {
    const { _id, articleDetails } = input;

    type TCategory = { articleDetailId: string }
    const data: T = {
      articleDetails: articleDetails.map((articleDetail: TCategory) => ({ articleDetailId: new ObjectId(articleDetail.articleDetailId) }))
    } as any as T
    const article = new Article(data as any as IArticle);
    return article.update(data as any as IArticle, _id)
  }
}

export default new AttachArticleDetails();