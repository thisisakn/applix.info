import { isNumber } from '@/app/utilities';
import Article, { IArticle } from '@/app/models/article.models';
import { ObjectId } from 'mongodb';
interface IProps {
  _id: ObjectId
}

class GetDetail {
  async execute(input: IProps) {

    const result = await this.query(input);
    return result.length > 0 ? result[0] : {}
  }

  async query(input: IProps) {
    const { _id } = input;
    console.log('_id', _id)
    const query = [];

    // filter by _id
    query.push({
      $match: { _id: new ObjectId(_id) }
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
          // {
          //   $sort: {
          //     'ArticleDetail.asc_index': 1,
          //   }
          // }
        ],
        as: "articleDetails",
      },
    });

    // // sort
    // query.push({
    //   $sort: { "articleDetails.asc_index": 1 }  // Sort articleDetails by asc_index in ascending order
    // });

    // query.push({
    //   $project: {
    //     _id: 1,                        // Include the _id in the result
    //     name: 1,                       // Include the article name
    //     articleDetails: 1              // Include the sorted articleDetails
    //   }
    // });


    const data = await (new Article()).aggregate(query);
    return data
  }
}

export default new GetDetail();
