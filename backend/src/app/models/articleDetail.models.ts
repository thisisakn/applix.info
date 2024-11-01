import { MongodbModel } from '@/core/databases/mongodbModel';

export interface IArticleDetail {
  _id?: string
  type: string
  title?: number
  asc_index: number
  before_description?: string
  value: string
  after_description?: string
}

export default class ArticleDetail extends MongodbModel<IArticleDetail> {
  constructor(record: IArticleDetail) {
    super(record);
  }
}