import { isNumber } from '@/app/utilities';
import Article, { IArticle } from '@/app/models/article.models';
interface IProps {
  pageAt?: number,
  searchWord?: string,
  limit?: number
}

class GetAllArticles {
  async execute(input: IProps) {
    let PAGE_LIMIT = input.limit || 10;
    const result = await this.query(input, Number(PAGE_LIMIT));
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
    const { pageAt, searchWord } = input;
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
          'title': { $regex: searchWord },
        },
      }
      )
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

export default new GetAllArticles();
