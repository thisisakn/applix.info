import Article, { IArticle } from '@/app/models/article.models';
// export { RegistrationValidator } from '@/app/modules/author/register/register.validator';

class SaveArticle<T extends Record<string, any>> {
  async execute(input: T) {
    const { _id, title, status, metaTag, intro, description, image, link } = input;

    const data: T = {
      title, status, metaTag, intro, description, image, link
    } as any as T
    const article = new Article(data as any as IArticle);
    console.log('_id', _id)
    return await _id ?
      article.update(data as any as IArticle, _id)
      :
      article.save(data as any as IArticle);
  }
}

export default new SaveArticle();