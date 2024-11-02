import Article, { IArticle } from '@/app/models/article.models';
import { ObjectId } from 'mongodb';
class GetAllArticles {
  async execute() {

    const data = await this.query();
    return { data, paginate: {} }
  }

  async query() {
    return await (new Article({} as any as IArticle)).aggregate([
      // {
      //   $match: {
      //     _id: new ObjectId("6723add82e95bb512fa2b312"),
      //   },
      // },
      {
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

      },
      {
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

      },
    ]);
  }
}

export default new GetAllArticles();
