import type { MockId } from './mockId';

export type TArticleCategory = {
  _id: number,
  article_id: MockId,
  category_id: number,
  created_at: string,
  updated_at: string,
  deleted_at: string
}
export const mockArticleCategory: TArticleCategory[] = [
  {
    "_id": 1,
    "article_id": 1,
    "category_id": 2,
    "created_at": "2022-02-05 16:47:20",
    "updated_at": "2022-02-05 16:47:20",
    "deleted_at": ""
  },
  {
    "_id": 2,
    "article_id": 2,
    "category_id": 2,
    "created_at": "2022-02-05 16:47:20",
    "updated_at": "2022-02-05 16:47:20",
    "deleted_at": ""
  },
  {
    "_id": 3,
    "article_id": 3,
    "category_id": 1,
    "created_at": "2022-02-05 16:47:20",
    "updated_at": "2022-02-05 16:47:20",
    "deleted_at": ""
  },
  {
    "_id": 4,
    "article_id": 3,
    "category_id": 3,
    "created_at": "2022-02-05 16:47:20",
    "updated_at": "2022-02-05 16:47:20",
    "deleted_at": ""
  },
  {
    "_id": 5,
    "article_id": 4,
    "category_id": 3,
    "created_at": "2022-02-05 16:47:20",
    "updated_at": "2022-02-05 16:47:20",
    "deleted_at": ""
  },
  {
    "_id": 6,
    "article_id": 5,
    "category_id": 1,
    "created_at": "2022-02-05 16:47:20",
    "updated_at": "2022-02-05 16:47:20",
    "deleted_at": ""
  },
  {
    "_id": 7,
    "article_id": 5,
    "category_id": 4,
    "created_at": "2022-02-05 16:47:20",
    "updated_at": "2022-02-05 16:47:20",
    "deleted_at": ""
  },
  {
    "_id": 8,
    "article_id": 6,
    "category_id": 3,
    "created_at": "2022-02-05 16:47:20",
    "updated_at": "2022-02-05 16:47:20",
    "deleted_at": ""
  },
  {
    "_id": 9,
    "article_id": 6,
    "category_id": 4,
    "created_at": "2022-02-05 16:47:20",
    "updated_at": "2022-02-05 16:47:20",
    "deleted_at": ""
  },
  {
    "_id": 10,
    "article_id": 7,
    "category_id": 1,
    "created_at": "2022-02-05 16:47:20",
    "updated_at": "2022-02-05 16:47:20",
    "deleted_at": ""
  },
  {
    "_id": 11,
    "article_id": 7,
    "category_id": 4,
    "created_at": "2022-02-05 16:47:20",
    "updated_at": "2022-02-05 16:47:20",
    "deleted_at": ""
  },
  {
    "_id": 12,
    "article_id": 8,
    "category_id": 1,
    "created_at": "2022-02-05 16:47:20",
    "updated_at": "2022-02-05 16:47:20",
    "deleted_at": ""
  },
  {
    "_id": 13,
    "article_id": 8,
    "category_id": 4,
    "created_at": "2022-02-05 16:47:20",
    "updated_at": "2022-02-05 16:47:20",
    "deleted_at": ""
  },
  {
    "_id": 14,
    "article_id": 9,
    "category_id": 1,
    "created_at": "2022-02-05 16:47:20",
    "updated_at": "2022-02-05 16:47:20",
    "deleted_at": ""
  },
  {
    "_id": 15,
    "article_id": 9,
    "category_id": 4,
    "created_at": "2022-02-05 16:47:20",
    "updated_at": "2022-02-05 16:47:20",
    "deleted_at": ""
  },
  {
    "_id": 16,
    "article_id": 10,
    "category_id": 3,
    "created_at": "2022-02-18 16:47:20",
    "updated_at": "2022-02-18 16:47:20",
    "deleted_at": ""
  },
  {
    "_id": 20,
    "article_id": 11,
    "category_id": 3,
    "created_at": "2222-02-20 02:02:32",
    "updated_at": "2222-02-20 02:02:32",
    "deleted_at": ""
  },
  {
    "_id": 21,
    "article_id": { "$oid": "6b1ae7b026b8b31e2782a668" },
    "category_id": 1,
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": 22,
    "article_id": { "$oid": "6b1ae7b026b8b31e2782a668" },
    "category_id": 4,
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "_id": 23,
    "article_id": 13,
    "category_id": 3,
    "created_at": "2022-02-26 09:32:57",
    "updated_at": "2022-02-26 09:32:57",
    "deleted_at": ""
  },
  {
    "_id": 24,
    "article_id": 13,
    "category_id": 4,
    "created_at": "2022-02-26 09:32:57",
    "updated_at": "2022-02-26 09:32:57",
    "deleted_at": ""
  },
  {
    "_id": 25,
    "article_id": 14,
    "category_id": 4,
    "created_at": "2022-02-27 11:10:29",
    "updated_at": "2022-02-27 11:10:29",
    "deleted_at": ""
  },
  {
    "_id": 26,
    "article_id": 15,
    "category_id": 3,
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "_id": 27,
    "article_id": 16,
    "category_id": 1,
    "created_at": "2022-03-26 01:49:57",
    "updated_at": "2022-03-26 01:49:57",
    "deleted_at": ""
  },
  {
    "_id": 28,
    "article_id": 16,
    "category_id": 4,
    "created_at": "2022-03-26 01:49:57",
    "updated_at": "2022-03-26 01:49:57",
    "deleted_at": ""
  }
]