export interface TDic {
  [key: string]: string | number | Date | boolean | null | undefined | TDic | TDic[] | string[];
}

export type TApiResponse<T> = {
  statusCode: number,
  data?: T,
  message?: TDic
}


export interface TArticleDetail {
  _id?: string,
  article_id?: string,
  type?: string,
  asc_index?: number,
  title?: string,
  value: string,
  before_description?: string,
  after_description?: string,
  createdAt?: string,
  updatedAt?: string,
  deletedAt?: string,

};

export type TCategory = {
  _id: string,
  name: string,
  description: string,
  meta: string,
  parent_id: number,
  deleted_at: string
}

export type TFileInfo = {
  name: string,
  content: string
}

export type TArticle = {
  _id: string,
  title: string,
  link: string,
  metaTag: string,
  description: string,
  image: string,
  intro: string,
  categories: TCategory[],
  articleDetails: TArticleDetail[],
  createdAt: string,
  updatedAt: string,
  deletedAt?: string,
}