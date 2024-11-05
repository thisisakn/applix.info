import { ObjectId } from 'mongodb';
import ArticleDetail, { IArticleDetail } from '@/app/models/articleDetail.models';
import Article, { IArticle } from '@/app/models/article.models';
// export { RegistrationValidator } from '@/app/modules/author/register/register.validator';

class SaveArticleDetail<T extends Record<string, any>> {
  async execute(input: T) {
    const { articleId } = input;
    const result = await this.saveDetail(input);
    this.attachToArticle(articleId, result._id);
    return result;
  }

  async saveDetail(input: T) {
    const { _id, type, asc_index, title, value, before_description, after_description } = input;

    const articleDetail = new ArticleDetail({} as any as IArticleDetail);
    if (_id) {
      const updated_at = new Date();
      const data: T = {
        type, asc_index, title, value, before_description, after_description, updated_at
      } as any as T
      return await articleDetail.update(data as any as IArticleDetail, _id)
    }
    else {
      const created_at = new Date();
      const updated_at = new Date();
      const data: T = {
        type, asc_index, title, value, before_description, after_description, created_at, updated_at
      } as any as T
      return await articleDetail.save(data as any as IArticleDetail);
    }
  }

  async attachToArticle(articleId: ObjectId, articleDetailId: ObjectId) {
    const article = new Article({} as any as IArticle);
    const articleResult = await article.findOneById(articleId) as IArticle;
    let articleDetails: any[] = [];
    console.log('articleResult', articleResult)
    if (articleResult && articleResult.articleDetails) {
      const hasRecord = articleResult.articleDetails
        // .find((obj: { articleDetailId: ObjectId }) => new ObjectId(obj.articleDetailId) === new ObjectId(articleDetailId))
        .find((obj: { articleDetailId: ObjectId }) => obj.articleDetailId == articleDetailId)
      console.log('hasRecord', hasRecord)
      if (!hasRecord) {
        articleDetails = [...articleResult.articleDetails, { articleDetailId: new ObjectId(articleDetailId) }]
        article.update({ articleDetails } as any as IArticle, articleId)
      }
    }
    else {
      articleDetails = [{ articleDetailId: new ObjectId(articleDetailId) }]
      article.update({ articleDetails } as any as IArticle, articleId)
    }

  }
}

export default new SaveArticleDetail();
