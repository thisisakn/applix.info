import type { Request, Response } from 'express';
import { HTTP_STATUS_CODE } from '@/config';

import { Validate } from '@/core/decorators';
import { GetArticleByLinkValidator } from '@/app/modules/articles/getArticleByLink/getArticleByLink.validator';
import getAllArticles from '@/app/modules/articles/getall/getAllArticles';
import getArticleByLink from '@/app/modules/articles/getArticleByLink/getArticleByLink';
import GetAllArticlesByCategory from '@/app/modules/articles/getAllArticlesByCategory/GetAllArticlesByCategory';
import { GetAllArticlesByCategoryValidator } from '@/app/modules/articles/getAllArticlesByCategory/GetAllArticlesByCategory.validator';
import GetCategoryList from '@/app/modules/categories/getCategoryList/GetCategoryList';
import GetCount from '@/app/modules/articles/getCount/getCount';

export default class ArticleController {

  static async getCount(req: Request, res: Response) {
    const input = {};
    const result = await GetCount.execute(input);
    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

  static async getAllArticles(req: Request, res: Response) {
    const { pageAt, searchWord, limit, feature, orderBy, forThisMonth } = req.body;
    const input = { pageAt, searchWord, limit, feature, orderBy, forThisMonth };
    const result = await getAllArticles.execute(input);
    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

  @Validate<GetAllArticlesByCategoryValidator>(GetAllArticlesByCategoryValidator)
  static async getAllArticlesByCategory(req: Request, res: Response) {
    const { pageAt, searchWord, categoryName, limit } = req.body;
    const input = { pageAt, searchWord, categoryName, limit };
    const result = await GetAllArticlesByCategory.execute(input);
    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

  @Validate<GetArticleByLinkValidator>(GetArticleByLinkValidator)
  static async getArticleByLink(req: Request, res: Response) {
    const { link } = req.body;
    const input = { link };
    const result = await getArticleByLink.execute(input);
    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

  // @Validate<GetArticleByLinkValidator>(GetArticleByLinkValidator)
  static async getCategoryList(req: Request, res: Response) {
    const input = {};
    const result = await GetCategoryList.execute(input);
    console.group('getCategoryList');
    console.log('result',result)
    console.groupEnd();
    res.status(HTTP_STATUS_CODE.OK).json(result)
  }
}
