import { MongodbModel } from '@/core/databases/mongodbModel';

export interface ICategory {
  _id?: string
  name: string,
  image: string,
  description: string,
  meta: string,
  parent_id: number,
  created_at: string,
  updated_at: string,
  deleted_at: string
}

export default class Category extends MongodbModel<ICategory> {
  constructor(record: ICategory) {
    super(record);
  }
}