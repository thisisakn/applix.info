import { ObjectId } from 'mongodb';
import ArticleDetail, { IArticleDetail } from '@/app/models/articleDetail.models';
import Article, { IArticle } from '@/app/models/article.models';
export { DeleteArticleDetailValidator } from './DeleteArticleDetail.validator';

class DeleteArticleDetail<T extends Record<string, any>> {
  async execute(input: T) {
    const data = await this.updateArticleDetail(input);
    this.detachArticleDetails(input.articleId, data._id);
    return { data };
  }

  async updateArticleDetail(input: T) {
    const { _id } = input;

    const articleDetail = new ArticleDetail();
    const updatedAt = new Date();
    const deletedAt = new Date();
    const data: T = {
      updatedAt, deletedAt
    } as any as T
    return await articleDetail.update<IArticleDetail>(data as any as IArticleDetail, _id)

  }
  async detachArticleDetails(articleId: ObjectId, articleDetailId: ObjectId) {
    const article = new Article();
    const articleResult = await article.findOneById(articleId) as IArticle;
    type articleDetailIds = { articleDetailId: ObjectId };
    let articleDetails: articleDetailIds[] = [];
    if (articleResult && articleResult.articleDetails) {
      const records: articleDetailIds[] = (articleResult.articleDetails
        .filter((obj: { articleDetailId: ObjectId }) => obj.articleDetailId != articleDetailId) || []) as articleDetailIds[];
      if (records.length !== 0) {
        articleDetails = [...articleResult.articleDetails]
      }
      console.log('hello', articleDetails, 'record', records, articleDetailId)
      article.update<IArticle>({ articleDetails } as any as IArticle, articleId)
    }
    else {
      console.log('world')
      article.update<IArticle>({ articleDetails } as any as IArticle, articleId)
    }
  }
}

export default new DeleteArticleDetail();
