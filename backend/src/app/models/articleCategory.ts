import { MongodbModel } from '@/core/databases/mongodbModel';
import { ObjectId } from 'mongodb';
export interface IArticleCategory {
  _id?: string
  title: string
  status: number
  metaTag: string
  intro: string
  description: string
  categories?: { categoryId: ObjectId }[]
}

export default class ArticleCategory extends MongodbModel<IArticleCategory> {
  constructor(record: IArticleCategory) {
    super(record);
  }
}