import type { NextApiRequest, NextApiResponse } from 'next';
import { mockArticles } from 'app/mocks/article.mocks';
import {
  isPublishedMockArticle,
  mapMockArticleSummary,
  type MockArticleSummary,
} from 'app/mocks/mockArticleData';

type ArticleListResponse = {
  data: MockArticleSummary[];
  paginate: {
    total: number;
    pageAt: number;
    totalPages: number;
  };
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ArticleListResponse | { message: string }>,
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ message: 'Method not allowed' });
    return;
  }

  const body =
    typeof req.body === 'object' && req.body !== null ? req.body : {};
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
          article.title.toLowerCase().includes(searchWord.toLowerCase())),
    )
    .sort(
      (left, right) =>
        new Date(mapMockArticleSummary(right).createdAt).getTime() -
        new Date(mapMockArticleSummary(left).createdAt).getTime(),
    );

  const total = articles.length;
  const start = (pageAt - 1) * limit;
  const data = articles
    .slice(start, start + limit)
    .map(mapMockArticleSummary);

  res.status(200).json({
    data,
    paginate: {
      total,
      pageAt: total === 0 ? 0 : pageAt,
      totalPages: Math.ceil(total / limit),
    },
  });
}
