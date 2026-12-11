import type { NextApiRequest, NextApiResponse } from 'next';
import { mockArticles } from 'app/mocks/article.mocks';
import { mockArticleCategory } from 'app/mocks/articleCategory.mocks';
import { mockArticleDetails } from 'app/mocks/articleDetail.mocks';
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
  image: string;
  createdAt: string;
  updatedAt: string;
  categories: ArticleCategory[];
};

type ArticleDetail = {
  _id: string;
  article_id: string;
  type: string;
  asc_index: number;
  title: string;
  value: string;
  before_description: string;
  after_description: string;
  created_at: string;
  updated_at: string;
};

type ArticleResponse = ArticleSummary & {
  status: number;
  metaTag: string;
  description: string;
  intro: string;
  articleDetails: ArticleDetail[];
  relatedItems: ArticleSummary[];
};

const getCategories = (articleId: MockId): ArticleCategory[] =>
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

const mapArticleSummary = (
  article: (typeof mockArticles)[number],
): ArticleSummary => ({
  _id: normalizeMockId(article.id),
  title: article.title,
  link: article.link,
  image: article.image.replace(/^media\/articles\//, ''),
  createdAt: article.created_at,
  updatedAt: article.updated_at,
  categories: getCategories(article.id),
});

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ArticleResponse | { message: string }>,
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ message: 'Method not allowed' });
    return;
  }

  const link =
    typeof req.body?.link === 'string' ? req.body.link.trim() : '';
  if (!link) {
    res.status(400).json({ message: 'Article link is required' });
    return;
  }

  const article = mockArticles.find(
    (item) =>
      item.link === link && item.status === 1 && item.deleted_at === '',
  );
  if (!article) {
    res.status(404).json({ message: 'Article not found' });
    return;
  }

  const articleDetails = mockArticleDetails
    .filter(
      (detail) =>
        normalizeMockId(detail.article_id) === normalizeMockId(article.id) &&
        detail.deleted_at === '' &&
        !(article.id === 6 && detail.type === 3),
    )
    .sort((left, right) => left.asc_index - right.asc_index)
    .map((detail) => ({
      _id: String(detail.id),
      article_id: normalizeMockId(detail.article_id),
      type:
        detail.type === 1
          ? 'image'
          : detail.type === 2
            ? 'code'
            : detail.type === 3
              ? 'command'
              : 'text',
      asc_index: detail.asc_index,
      title: detail.title,
      value:
        detail.type === 1
          ? detail.value.replace(/^media\/articles\//, '')
          : detail.value,
      before_description: detail.before_description,
      after_description: detail.after_description,
      created_at: detail.created_at,
      updated_at: detail.updated_at,
    }));

  const categoryIds = new Set(
    getCategories(article.id).map((category) => category._id),
  );
  const relatedItems = mockArticles
    .filter(
      (item) =>
        normalizeMockId(item.id) !== normalizeMockId(article.id) &&
        item.status === 1 &&
        item.deleted_at === '' &&
        getCategories(item.id).some((category) =>
          categoryIds.has(category._id),
        ),
    )
    .sort(
      (left, right) =>
        new Date(right.created_at).getTime() -
        new Date(left.created_at).getTime(),
    )
    .slice(0, 6)
    .map(mapArticleSummary);

  res.status(200).json({
    ...mapArticleSummary(article),
    status: article.status,
    metaTag: article.meta_tag,
    description: article.description,
    intro: article.intro,
    articleDetails,
    relatedItems,
  });
}