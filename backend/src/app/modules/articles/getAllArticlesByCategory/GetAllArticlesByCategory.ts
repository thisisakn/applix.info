import { isNumber } from '@/app/utilities';
import Article, { IArticle } from '@/app/models/article.models';
import getCategoryByName from '@/app/modules/categories/getCategoryByName/getCategoryByName';
interface IProps {
  pageAt?: number,
  searchWord?: string
  categoryName: string
}

const PAGE_LIMIT = 10;
class GetAllArticlesByCategory {
  async execute(input: IProps) {

    const result = await this.query(input);
    const category = await getCategoryByName.execute({ name: input.categoryName });
    console.log('category', category)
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

  async query(input: IProps) {
    const { pageAt, searchWord, categoryName } = input;
    let page = 0;
    if (pageAt) {
      page = isNumber(pageAt) ? pageAt : 1 || 1;
      if (page >= 1) page = page - 1;
      else if (page < 1) page = 0;
    }

    const query = [];

    //name: { $regex: new RegExp(`^${name}$`, 'i') }



    if (searchWord) {
      query.push(
        {
          $match: { "title": searchWord }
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
        data: [{ $sort: { createdAt: -1 } }, { $skip: fromPage }, { $limit: PAGE_LIMIT }],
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
}

export default new GetAllArticlesByCategory();
