export interface TDic {
  [key: string]: string | number | Date | boolean | null | undefined | TDic | TDic[] | string[];
}

export type TApiResponse<T> = {
  statusCode: number,
  data?: T,
  message?: TDic
}

export interface ITutorial {
  _id: string,
  title: string,
  link: string,
  metaTag: string,
  description: string,
  image: string,
  intro: string,
  createdAt: string,
  updatedAt: string,
  categories: ICategory[],
  articleDetails: ITutorialDetail[]
}

export interface ITutorialWithRelated extends ITutorial {
  relatedItems: ITutorial[]
}
export interface ITutorialDetail {
  _id?: string,
  article_id?: string,
  type?: string,
  asc_index?: number,
  title?: string,
  value?: string,
  before_description?: string,
  after_description?: string,
  created_at?: string,
  updated_at?: string,
  deleted_at?: string,

};

export type ICategory = {
  _id: string,
  name: string,
  image: string,
  description: string,
  meta: string,
  parent_id: number,
  deleted_at: string
}

export type TFileInfo = {
  name: string,
  content: string
}
