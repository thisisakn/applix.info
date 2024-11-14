import { isNumber } from '@/app/utilities';
import Article, { IArticle } from '@/app/models/Article.models';
import { ICategory } from '@/app/models/Category.models';
import { ObjectId } from 'mongodb';
interface IProps {
  link: string
}

class GetArticleByLink {
  async execute(input: IProps) {

    const result = await this.getDetail(input);
    // return result.length > 0 ? result[0] : {}
    if (result.length > 0) {
      const detail = result[0]
      const categories_ids: ObjectId[] = detail.categories.map((category: ICategory) => category._id) as ObjectId[];
      detail.relatedItems = await this.getRelated(categories_ids);
      this.updateHitCount((detail.hitCount || 0) + 1, detail._id);
      return detail;
    }
    else {
      return {}
    }
  }

  updateHitCount(hitCount: number, _id: ObjectId) {
    const article = new Article();
    type THitCount = { hitCount: number }
    const data: THitCount = { hitCount }
    article.update<THitCount>(data, _id);
  }

  async getRelated(categories_ids: ObjectId[]) {
    const query = [];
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

    query.push({
      $project: {
        title: 1,
        status: 1,
        image: 1,
        link: 1,
        // metaTag: 1,
        // intro: 1,
        categories: 1,
        createdAt: 1,
        updatedAt: 1,
        // productDetails: 1,
      }
    });
    query.push({
      $match: {
        "categories._id": { $in: [...categories_ids] }
      }
    });
    query.push({ $sample: { size: 6 } }); // size of records
    return await (new Article()).aggregate(query);
  }

  async getDetail(input: IProps) {
    const { link } = input;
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
          },
        ],
        as: "articleDetails",
      },
    });


    query.push(
      {
        $addFields: {
          articleDetails: {
            $sortArray: {                             // Sort the 'articleDetails' array by 'asc_index'
              input: "$articleDetails",              // Array to sort
              sortBy: { "asc_index": 1 }              // Sort by 'asc_index' in ascending order
            }
          }
        }
      }
    )

    return await (new Article()).aggregate(query);
  }
}

export default new GetArticleByLink();
