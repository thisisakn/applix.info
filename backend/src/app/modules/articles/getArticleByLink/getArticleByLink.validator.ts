import { ObjectId } from 'mongodb';
import Validator from '@/core/validators';
import Article, { IArticle } from '@/app/models/article.models';

export class GetArticleByLinkValidator extends Validator {
  async validate(input: any) {
    const { req: { body: { link } } } = input;

    this.input(link, 'link')
      .minLength(10, 'Article Link should be at lease 10 characters')
      .required('Article Link Is Required.')
      .custom(async () => {
        let query: any[] = [];
        if (link) {
          query = [
            {
              $match: {
                link: link,
              },
            }
          ]
        }
        else {
          return false;
        }
        const article: any[] = await (new Article({} as any as IArticle)).aggregate(query)
        return article.length !== 0;
      }, 'Article Does not exist.')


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
