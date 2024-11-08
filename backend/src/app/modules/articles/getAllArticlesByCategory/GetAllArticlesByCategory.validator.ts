import { ObjectId } from 'mongodb';
import Validator from '@/core/validators';
import Article, { IArticle } from '@/app/models/article.models';

export class GetAllArticlesByCategoryValidator extends Validator {
  async validate(input: any) {
    const { req: { body: { name } } } = input;

    this.input(name, 'name')
      .minLength(10, 'Title should be at lease 10 characters')
      .required()
    // .custom(async () => {
    //   let query: any[] = [];
    //   if (_id) {
    //     query = [
    //       {
    //         $match: {
    //           "$and": [
    //             { "_id": { $ne: new ObjectId(_id) } },
    //             { "link": link }
    //           ]
    //         }
    //       }
    //     ]
    //   }
    //   else {
    //     query = [
    //       {
    //         $match: {
    //           link: link,
    //         },
    //       }
    //     ]
    //   }
    //   const article: any[] = await (new Article({} as any as IArticle)).aggregate(query)
    //   return article.length == 0;
    // }, 'The link already existed in the records.')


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
