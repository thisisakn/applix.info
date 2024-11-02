export interface TDic {
  [key: string]: string | number | Date | boolean | null | undefined | TDic | TDic[] | string[];
}

export type TApiResponse<T> = {
  statusCode: number,
  data?: T,
  message?: TDic
}


// {
//   "statusCode": 400,
//   "message": {
//       "title": [
//           "Title should be at lease 10 characters"
//       ],
//       "intro": [
//           "Intro is required."
//       ]
//   }
// }