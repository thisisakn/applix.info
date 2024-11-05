import { ObjectId } from 'mongodb';
import Validator from '@/core/validators';
import Article, { IArticle } from '@/app/models/article.models';

export class SaveArticleValidator extends Validator {
  async validate(input: any) {
    const { req: { body: { _id, title, status, metaTag, intro, description, image, link } } } = input;

    this.input(title, 'title')
      .minLength(10, 'Title should be at lease 10 characters')
      .required()
      .custom(async () => {
        let query: any[] = [];
        if (_id) {
          query = [
            {
              $match: {
                "$and": [
                  { "_id": { $ne: new ObjectId(_id) } },
                  { "title": title }
                ]
              }
            }
          ]
        }
        else {
          query = [
            {
              $match: {
                title: title,
              },
            }
          ]
        }
        const article: any[] = await (new Article({} as any as IArticle)).aggregate(query)
        return article.length == 0;
      }, 'The title already existed in the records.')
      .custom(async () => {
        let query: any[] = [];
        if (_id) {
          query = [
            {
              $match: {
                "$and": [
                  { "_id": { $ne: new ObjectId(_id) } },
                  { "link": link }
                ]
              }
            }
          ]
        }
        else {
          query = [
            {
              $match: {
                link: link,
              },
            }
          ]
        }
        const article: any[] = await (new Article({} as any as IArticle)).aggregate(query)
        return article.length == 0;
      }, 'The link already existed in the records.')

    this.input(status, 'status')
      // .isPureString()
      // .minLength(6, 'min value must be 6')
      .required('hay ');

    this.input(metaTag, 'metaTag')
      .required();
    // .isEmail('Invalid Email address');

    this.input(intro, 'intro')
      .required("Intro is required.");

    this.input(description, 'description')
      .required('Description is required.');

    this.input(image, 'image')
      .required("Image is required.");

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
