import Article, { IArticle } from '@/app/models/article.models';
// import { ObjectId } from 'mongodb';
interface IProps {
  pageAt: number
}
class GetAllArticles {
  async execute(input: IProps) {

    const result = await this.query(input);
    // let data = [];
    // let pagination = {};
    if (result.length >= 1) {
      const { data, paginate: [paginate] } = result[0];
      return { data, paginate }
    }
    else {
      return { data: [], paginate: {} }
    }
    // return result.length >= 1 ? result[0] : {};
  }

  async query(input: IProps) {
    const { pageAt } = input;
    const count = 2;
    const page = (typeof pageAt == 'number' ? pageAt : 1 || 1) - 1;
    console.log('page', page)
    return await (new Article({} as any as IArticle)).aggregate([
      // {
      //   $match: {
      //     _id: new ObjectId("6723add82e95bb512fa2b312"),
      //   },
      // },
      // {
      //   $count: "passing_scores"
      // },
      // {
      //   // $facet: {
      //   //   paginatedResults: [{ $skip: 1 }, { $limit: 1 }],
      //   //   totalCount: [
      //   //     {
      //   //       $count: 'count',
      //   //     }
      //   //   ]
      //   // }
      //   $count: "Total"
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
        $facet: {
          data: [{ $skip: count * page }, { $limit: count }],
          paginate: [
            {
              $count: 'total',
            },
            {
              $addFields: {
                pageAt: page + 1,
                totalPages: {
                  // $floor: {
                  //   $divide: ['$total', count],
                  // },
                  $ceil: {
                    $divide: ['$total', count],
                  },
                  // $divide: ['$total', count],
                },
              },
            },
          ],
          // paginate: {

          //   $count: 'total',
          //   // },
          //   // {
          //   $addFields: {
          //     pageAt: page,
          //     totalPages: {
          //       // $floor: {
          //       //   $divide: ['$total', count],
          //       // },
          //       $ceil: {
          //         $divide: ['$total', count],
          //       },
          //       // $divide: ['$total', count],
          //     },
          //   },
          //   // },
          // },
        },
      },
      // {
      //   $lookup: {
      //     from: "ArticleDetail",
      //     localField: "articleDetails.articleDetailId",
      //     foreignField: "_id",
      //     pipeline: [
      //       {
      //         $match: {
      //           deleted_at: { $exists: false }
      //         }
      //       }
      //     ],
      //     as: "articleDetails",
      //   },

      // },
    ]);
  }
}

export default new GetAllArticles();
