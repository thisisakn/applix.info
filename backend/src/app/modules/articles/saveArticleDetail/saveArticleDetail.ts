import { ObjectId } from 'mongodb';
import ArticleDetail, { IArticleDetail } from '@/app/models/ArticleDetail.models';
import Article, { IArticle } from '@/app/models/Article.models';
// export { RegistrationValidator } from '@/app/modules/author/register/register.validator';

class SaveArticleDetail<T extends Record<string, any>> {
  async execute(input: T) {
    const { articleId } = input;
    const data = await this.saveDetail(input);
    this.attachToArticle(articleId, data._id);
    return { data };
  }

  async saveDetail(input: T) {
    const { _id, type, asc_index, title, value, before_description, after_description } = input;

    const articleDetail = new ArticleDetail();
    if (_id) {
      const updatedAt = new Date();
      const data: T = {
        type, asc_index, title, value, before_description, after_description, updatedAt
      } as any as T
      return await articleDetail.update<IArticleDetail>(data as any as IArticleDetail, _id)
    }
    else {
      const createdAt = new Date();
      const updatedAt = new Date();
      const data: T = {
        type, asc_index, title, value, before_description, after_description, createdAt, updatedAt
      } as any as T
      return await articleDetail.save<IArticleDetail>(data as any as IArticleDetail);
    }
  }

  async attachToArticle(articleId: ObjectId, articleDetailId: ObjectId) {
    const article = new Article();
    const articleResult = await article.findOneById(articleId) as IArticle;
    let articleDetails: any[] = [];
    if (articleResult && articleResult.articleDetails) {
      const hasRecord = articleResult.articleDetails
        .find((obj: { articleDetailId: ObjectId }) => obj.articleDetailId == articleDetailId)
      if (!hasRecord) {
        articleDetails = [...articleResult.articleDetails, { articleDetailId: new ObjectId(articleDetailId) }]
        article.update<IArticle>({ articleDetails } as any as IArticle, articleId)
      }
    }
    else {
      articleDetails = [{ articleDetailId: new ObjectId(articleDetailId) }]
      article.update<IArticle>({ articleDetails } as any as IArticle, articleId)
    }

  }
}

export default new SaveArticleDetail();
