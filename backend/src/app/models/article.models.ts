import { MongodbModel } from '@/core/databases/mongodbModel';

export interface IArticle {
  _id?: string
  title: string
  status: number
  metaTag: string
  intro: string
  description: string
}

export default class Article extends MongodbModel<IArticle> {
  constructor(record: IArticle) {
    super(record);
  }
}