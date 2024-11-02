import ArticleDetail, { IArticleDetail } from '@/app/models/articleDetail.models';
// export { RegistrationValidator } from '@/app/modules/author/register/register.validator';

class SaveArticleDetail<T extends Record<string, any>> {
  async execute(input: T) {
    const { _id, type, asc_index, title, value, before_description, after_description } = input;

    const articleDetail = new ArticleDetail({} as any as IArticleDetail);
    if (_id) {
      const updated_at = new Date();
      const data: T = {
        type, asc_index, title, value, before_description, after_description, updated_at
      } as any as T
      return await articleDetail.update(data as any as IArticleDetail, _id)
    }
    else {
      const created_at = new Date();
      const updated_at = new Date();
      const data: T = {
        type, asc_index, title, value, before_description, after_description, created_at, updated_at
      } as any as T
      return await articleDetail.save(data as any as IArticleDetail);
    }
  }
}

export default new SaveArticleDetail();
