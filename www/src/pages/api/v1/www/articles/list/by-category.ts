import type { NextApiRequest, NextApiResponse } from 'next';
import { mockArticleCategory } from 'app/mocks/articleCategory.mocks';
import { mockArticles } from 'app/mocks/article.mocks';
import { mockCategories } from 'app/mocks/category.mocks';
import { normalizeMockId, type MockId } from 'app/mocks/mockId';

type ArticleCategory = {
  _id: string;
  name: string;
  image: string;
  description: string;
  meta: string;
  parent_id: number;
  deleted_at: string;
};

type ArticleSummary = {
  _id: string;
  title: string;
  link: string;
  metaTag: string;
  description: string;
  image: string;
  intro: string;
  createdAt: string;
  updatedAt: string;
  categories: ArticleCategory[];
};

type CategoryArticleListResponse = {
  data: {
    category: ArticleCategory;
    articles: ArticleSummary[];
  };
  paginate: {
    total: number;
    pageAt: number;
    totalPages: number;
  };
};

const getArticleCategories = (articleId: MockId): ArticleCategory[] =>
  mockCategories
    .filter(
      (category) =>
        category.deleted_at === '' &&
        mockArticleCategory.some(
          (relation) =>
            normalizeMockId(relation.article_id) ===
              normalizeMockId(articleId) &&
            relation.category_id === category.id &&
            relation.deleted_at === '',
        ),
    )
    .map((category) => ({
      _id: String(category.id),
      name: category.name,
      image: category.image,
      description: category.description,
      meta: category.meta,
      parent_id: category.parent_id,
      deleted_at: category.deleted_at,
    }));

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
    (item) =>
      item.deleted_at === '' &&
      item.name.toLowerCase() === categoryName.toLowerCase(),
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
        article.status === 1 &&
        article.deleted_at === '' &&
        (!searchWord ||
          article.title.toLowerCase().includes(searchWord.toLowerCase())) &&
        mockArticleCategory.some(
          (relation) =>
            normalizeMockId(relation.article_id) ===
              normalizeMockId(article.id) &&
            relation.category_id === category.id &&
            relation.deleted_at === '',
        ),
    )
    .sort(
      (left, right) =>
        new Date(right.created_at).getTime() -
        new Date(left.created_at).getTime(),
    );

  const total = articles.length;
  const start = (pageAt - 1) * limit;
  const pageArticles = articles.slice(start, start + limit).map((article) => ({
    _id: normalizeMockId(article.id),
    title: article.title,
    link: article.link,
    metaTag: article.meta_tag,
    description: article.description,
    image: article.image.replace(/^media\/articles\//, ''),
    intro: article.intro,
    createdAt: article.created_at,
    updatedAt: article.updated_at,
    categories: getArticleCategories(article.id),
  }));

  res.status(200).json({
    data: {
      category: {
        _id: String(category.id),
        name: category.name,
        image: category.image,
        description: category.description,
        meta: category.meta,
        parent_id: category.parent_id,
        deleted_at: category.deleted_at,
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