import Article, { IArticle } from '@/app/models/article.models';
export { SaveArticleValidator } from '@/app/modules/articles/save/saveArticle.validator';

class SaveArticle<T extends Record<string, any>> {
  async execute(input: T) {
    const { _id, title, status, metaTag, intro, description, image, link } = input;


    const article = new Article({} as any as IArticle);
    if (_id) {
      const updatedAt = new Date();
      const data: T = {
        title, status, metaTag, intro, description, image, link, updatedAt
      } as any as T
      return await article.update(data as any as IArticle, _id)
    }
    else {
      const createdAt = new Date();
      const updatedAt = new Date();
      const data: T = {
        title, status, metaTag, intro, description, image, link, createdAt, updatedAt
      } as any as T
      return await article.save(data as any as IArticle);
    }
  }
}

export default new SaveArticle();