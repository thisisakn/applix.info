import { isNumber } from '@/app/utilities';
import Article, { IArticle } from '@/app/models/article.models';
import { ObjectId } from 'mongodb';
interface IProps {
  link: string
}

class GetArticleByLink {
  async execute(input: IProps) {

    const result = await this.query(input);
    return result.length > 0 ? result[0] : {}
  }

  async query(input: IProps) {
    const { link } = input;
    console.log('link', link)
    const query = [];

    // filter by _id
    query.push({
      $match: { link: link }
    });

    // for category
    query.push({
      $lookup: {
        from: "Category",
        localField: "categories.categoryId",
        foreignField: "_id",
        pipeline: [
          {
            $match: {
              deleted_at: { $exists: false }
            }
          }
        ],
        as: "categories",
      },
    });

    // for ArticleDetail
    query.push({
      $lookup: {
        from: "ArticleDetail",
        localField: "articleDetails.articleDetailId",
        foreignField: "_id",
        pipeline: [
          {
            $match: {
              deleted_at: { $exists: false }
            }
          }
        ],
        as: "articleDetails",
      },
    });


    return await (new Article({} as any as IArticle)).aggregate(query);
  }
}

export default new GetArticleByLink();
