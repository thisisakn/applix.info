import type { Request, Response, NextFunction } from 'express';
import { HTTP_STATUS_CODE } from '@/config';

import saveArticle from '@/app/modules/articles/save/saveArticle';
import attachCategories from '@/app/modules/articles/attachCategories/attachCategories';
import getAllArticles from '@/app/modules/articles/getall/getAllArticles';

export default class ArticleDashboardController {
  static async saveArticle(req: Request, res: Response, next?: NextFunction) {
    const { _id, title, status, metaTag, intro, description, image } = req.body;
    const input = { _id, title, status, metaTag, intro, description, image };

    const result = await saveArticle.execute(input);

    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

  static async attachCategory(req: Request, res: Response, next?: NextFunction) {
    const { _id, categories } = req.body;
    const input = { _id, categories };

    const result = await attachCategories.execute(input);

    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

  static async getAllArticles(req: Request, res: Response, next?: NextFunction) {
    // const { _id, categories } = req.body;
    // const input = { _id, categories };

    // const result = await attachCategories.execute(input);
    const result = await getAllArticles.execute();

    res.status(HTTP_STATUS_CODE.OK).json(result)
  }
}