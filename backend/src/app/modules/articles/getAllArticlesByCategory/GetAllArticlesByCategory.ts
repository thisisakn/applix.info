import { isNumber } from '@/app/utilities';
import Article, { IArticle } from '@/app/models/Article';
import getCategoryByName from '@/app/modules/categories/getCategoryByName/getCategoryByName';
interface IProps {
  pageAt?: number,
  searchWord?: string
  categoryName: string,
  limit?: number
}

export default new class GetAllArticlesByCategory {
  async execute(input: IProps) {
    const PAGE_LIMIT = input.limit || 10;
    const result = await this.query(input, Number(PAGE_LIMIT));
    const category = await getCategoryByName.execute({ name: input.categoryName });
    if (result.length >= 1) {
      const { data, paginate: [paginate] } = result[0];
      if (data.length >= 1) {
        return {
          data: {
            articles: data,
            category: category
          }, paginate
        }
      }
      return {
        data: {
          articles: [],
          category: category
        }, paginate: { pageAt: 0, totalPages: 0 }
      }
    }
    else {
      return {
        data: {
          articles: [],
          category: category
        }, paginate: { pageAt: 0, totalPages: 0 }
      }
    }
  }

  async query(input: IProps, PAGE_LIMIT: number) {
    const { pageAt, searchWord, categoryName } = input;
    let page = 0;
    if (pageAt) {
      page = isNumber(pageAt) ? pageAt : 1 || 1;
      if (page >= 1) page = page - 1;
      else if (page < 1) page = 0;
    }

    const query = [];
    // console.log('searchWord', searchWord)
    if (searchWord) {
      query.push(
        {
          $match: {
            // "title": searchWord 
            "title": {
              "$regex": searchWord,
              "$options": "i" // Makes the search case-insensitive
            }
          }
        })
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

    query.push(
      {
        $match: { "categories.name": { $regex: new RegExp(`^${categoryName}$`, 'i') } }
      })

    // for pagination
    const paginationPageAt = page;
    const fromPage: number = PAGE_LIMIT * page;
    query.push({
      $facet: {
        data: [
          { $sort: { createdAt: -1 } },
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
    });

    return await (new Article()).aggregate(query);
  }
};
