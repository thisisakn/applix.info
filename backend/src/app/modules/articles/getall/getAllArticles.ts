import { isNumber } from '@/app/utilities';
import Article, { IArticle } from '@/app/models/Article';
interface IProps {
  pageAt?: number,
  searchWord?: string,
  feature?: boolean,
  limit?: number,
  orderBy?: string,
  forThisMonth?: boolean,
}

export default new class GetAllArticles {
  async execute(input: IProps) {
    console.log('input=>',input)
    const PAGE_LIMIT = input.limit || 10;
    const result = await this.query(input, Number(PAGE_LIMIT));
    console.log('result=>',result)
    if (result.length >= 1) {
      const { data, paginate: [paginate] } = result[0];
      if (data.length >= 1) {
        return { data, paginate }
      }
      return { data: [], paginate: { pageAt: 0, totalPages: 0 } }
    }
    else {
      return { data: [], paginate: { pageAt: 0, totalPages: 0 } }
    }
  }

  async query(input: IProps, PAGE_LIMIT: number) {
    const { pageAt, searchWord, feature, orderBy, forThisMonth } = input;

    let page = 0;
    if (pageAt) {
      page = isNumber(pageAt) ? pageAt : 1 || 1;
      if (page >= 1) page = page - 1;
      else if (page < 1) page = 0;
    }

    const query = [];

    if (searchWord) {
      query.push({
        $match: {
          "title": {
            "$regex": searchWord,
            "$options": "i" // Makes the search case-insensitive
          }
        },
      }
      )
    }

    if (feature && feature === true) {
      query.push({
        $match: {
          isFeatured: true, // Only match tutorials that are featured
          // createdAt: {
          //   $gte: startOfMonth, // Tutorials created from the start of the month
          //   $lte: endOfMonth, // Tutorials created until the end of the month
          // },
        },
      });
    }

    if (forThisMonth && forThisMonth == true) {
      const startOfMonth = new Date();
      startOfMonth.setDate(1);
      startOfMonth.setHours(0, 0, 0, 0); // Start of the current month

      const endOfMonth = new Date();
      endOfMonth.setMonth(endOfMonth.getMonth() + 1); // Move to the next month
      endOfMonth.setDate(0); // Last day of the current month
      endOfMonth.setHours(23, 59, 59, 999); // End of the current month
      query.push({
        $match: {
          // isFeatured: true, // Only match tutorials that are featured
          createdAt: {
            $gte: startOfMonth, // Tutorials created from the start of the month
            $lte: endOfMonth, // Tutorials created until the end of the month
          },
        },
      });
    }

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

    let orderByQuery: { createdAt?: number, hitCount?: number } = { createdAt: -1 }
    if (orderBy && orderBy === 'hitCount') {
      orderByQuery = {
        hitCount: -1, // -1 means descending order
      };
    }
    // for pagination
    const paginationPageAt = page;
    const fromPage: number = PAGE_LIMIT * page;
    query.push({
      $facet: {
        data: [
          { $sort: orderByQuery },
          { $skip: fromPage },
          { $limit: PAGE_LIMIT },
          {
            $project: {
              _id: 1,
              name: 1,
              description: 1,
              meta: 1,
              parent_id: 1,
              createdAt: 1,
              image: 1,
              intro: 1,
              isFeatured: 1,
              link: 1,
              metaTag: 1,
              status: 1,
              title: 1,
              updatedAt: 1,
              categories: {
                $map: {
                  input: '$categories',
                  as: 'category',
                  in: {
                    _id: '$$category._id',
                    name: '$$category.name',
                    description: '$$category.description',
                    parent_id: '$$category.parent_id',
                  },
                },
              },
            },
          },
        ],
        paginate: [
          {
            $count: 'total',
          },
          {
            $addFields: {
              pageAt: paginationPageAt + 1,
              totalPages: {
                $ceil: {
                  $divide: ['$total', PAGE_LIMIT],
                },
              },
            },
          },
        ],
      },
    })
    return await (new Article()).aggregate(query);
  }
};
