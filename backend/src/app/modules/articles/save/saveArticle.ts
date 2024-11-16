import Article, { IArticle } from '@/app/models/Article';
export { SaveArticleValidator } from '@/app/modules/articles/save/saveArticle.validator';

class SaveArticle<T extends Record<string, any>> {
  async execute(input: T) {
    const { _id, title, status, metaTag, intro, description, image, link, isFeatured } = input;

    const article = new Article();
    const result = { data: {} };
    if (_id) {
      const updatedAt = new Date();
      const createdAt = new Date();
      const data: T = {
        title, status, metaTag, intro, description, image, link, isFeatured, createdAt, updatedAt
      } as any as T
      result.data = await article.update<IArticle>(data as any as IArticle, _id)
    }
    else {
      const createdAt = new Date();
      const updatedAt = new Date();
      const data: T = {
        title, status, metaTag, intro, description, image, link, isFeatured, hitCount: 0, createdAt, updatedAt
      } as any as T
      result.data = await article.save<IArticle>(data as any as IArticle);
    }
    return result;
  }
}

export default new SaveArticle();