import Article, { IArticle } from '@/app/models/article.models';
// export { RegistrationValidator } from '@/app/modules/author/register/register.validator';

class SaveArticle<T extends Record<string, any>> {
  async execute(input: T) {
    const { _id, title, status, metaTag, intro, description, image, link } = input;


    const article = new Article({} as any as IArticle);
    if (_id) {
      const updated_at = new Date();
      const data: T = {
        title, status, metaTag, intro, description, image, link, updated_at
      } as any as T
      return await article.update(data as any as IArticle, _id)
    }
    else {
      const created_at = new Date();
      const updated_at = new Date();
      const data: T = {
        title, status, metaTag, intro, description, image, link, created_at, updated_at
      } as any as T
      return await article.save(data as any as IArticle);
    }
  }
}

export default new SaveArticle();