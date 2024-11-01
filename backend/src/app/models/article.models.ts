import { ObjectId } from 'mongodb';
import { MongodbModel } from '@/core/databases/mongodbModel';

export interface IArticle {
  _id?: string
  title: string
  status: number
  metaTag: string
  intro: string
  description: string
  articleDetails: { articleDetailId: ObjectId }[]
  categories?: { categoryId: ObjectId }[]
}

export default class Article extends MongodbModel<IArticle> {
  constructor(record: IArticle) {
    super(record);
  }
}