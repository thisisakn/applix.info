import type { NextApiRequest, NextApiResponse } from 'next';
import { mockArticles } from 'app/mocks/article.mocks';
import { mockCategories } from 'app/mocks/category.mocks';
import {
  getMockArticleCategories,
  isPublishedMockArticle,
  mapMockArticleSummary,
  type MockArticleCategory,
  type MockArticleSummary,
} from 'app/mocks/mockArticleData';

type CategoryArticleListResponse = {
  data: {
    category: MockArticleCategory;
    articles: MockArticleSummary[];
  };
  paginate: {
    total: number;
    pageAt: number;
    totalPages: number;
  };
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<CategoryArticleListResponse | { message: string }>,
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ message: 'Method not allowed' });
    return;
  }

  const body =
    typeof req.body === 'object' && req.body !== null ? req.body : {};
  const categoryName =
    typeof body.categoryName === 'string' ? body.categoryName.trim() : '';

  if (!categoryName) {
    res.status(400).json({ message: 'Category name is required' });
    return;
  }

  const category = mockCategories.find(
    (item) => item.name.toLowerCase() === categoryName.toLowerCase(),
  );
  if (!category) {
    res.status(404).json({ message: 'Category not found' });
    return;
  }

  const requestedPage = Number(body.pageAt);
  const requestedLimit = Number(body.limit);
  const pageAt =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const limit =
    Number.isInteger(requestedLimit) && requestedLimit > 0
      ? Math.min(requestedLimit, 100)
      : 10;
  const searchWord =
    typeof body.searchWord === 'string' ? body.searchWord.trim() : '';

  const articles = mockArticles
    .filter(
      (article) =>
        isPublishedMockArticle(article) &&
        (!searchWord ||
          article.title.toLowerCase().includes(searchWord.toLowerCase())) &&
        getMockArticleCategories(article).some(
          (item) => item._id === category._id.$oid,
        ),
    )
    .sort(
      (left, right) =>
        new Date(mapMockArticleSummary(right).createdAt).getTime() -
        new Date(mapMockArticleSummary(left).createdAt).getTime(),
    );

  const total = articles.length;
  const start = (pageAt - 1) * limit;
  const pageArticles = articles.slice(start, start + limit).map((article) => ({
      ...mapMockArticleSummary(article),
  }));

  res.status(200).json({
    data: {
      category: {
          _id: category._id.$oid,
        name: category.name,
          image: '',
        description: category.description,
        meta: category.meta,
        parent_id: category.parent_id,
          deleted_at: '',
      },
      articles: pageArticles,
    },
    paginate: {
      total,
      pageAt: total === 0 ? 0 : pageAt,
      totalPages: Math.ceil(total / limit),
    },
  });
}