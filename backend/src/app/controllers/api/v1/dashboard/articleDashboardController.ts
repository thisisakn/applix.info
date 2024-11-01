import type { Request, Response, NextFunction } from 'express';
import { HTTP_STATUS_CODE } from '@/config';

import saveArticle from '@/app/modules/articles/save/saveArticle';

export default class ArticleDashboardController {
  static async saveArticle(req: Request, res: Response, next?: NextFunction) {
    console.log('req.body', req.body)
    const { _id, title, status, metaTag, intro, description, image } = req.body;
    const input = { _id, title, status, metaTag, intro, description, image };

    const result = await saveArticle.execute(input);

    res.status(HTTP_STATUS_CODE.OK).json(result)
  }
}