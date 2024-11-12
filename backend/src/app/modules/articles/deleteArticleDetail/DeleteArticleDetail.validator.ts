import { ObjectId } from 'mongodb';
import Validator from '@/core/validators';
import Article, { IArticle } from '@/app/models/article.models';
export class DeleteArticleDetailValidator extends Validator {
  async validate(input: any) {
    const { req: { body: { _id, articleId } } } = input;

    this.input(_id, '_id')
      .required('ID is required');

    this.input(articleId, 'articleId')
      .required('Article Id is required')
      .custom(async () => {
        let query: any[] = [];
        if (articleId) {
          try {
            const objectID: ObjectId = new ObjectId(articleId);
            query = [
              {
                $match: {
                  "_id": objectID
                }
              }

            ]
          }
          catch (e) {
            return false;
          }

        }
        else {
          return false;
        }
        const article: IArticle[] = await (new Article()).aggregate(query) as IArticle[];
        return article.length != 0;
      }, 'Article does not exist in the records.');

    const result = await this.isValidate();

    if (!result) {
      throw {
        code: 400,
        msg: this.message()
      }
    }
    return this;
  }
}
