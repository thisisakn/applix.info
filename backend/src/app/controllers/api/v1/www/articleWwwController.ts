import type { Request, Response } from 'express';
import { HTTP_STATUS_CODE } from '@/config';

import { Validate } from '@/core/decorators';
import { GetArticleByLinkValidator } from '@/app/modules/articles/getArticleByLink/getArticleByLink.validator';

import saveArticle, { SaveArticleValidator } from '@/app/modules/articles/save/saveArticle';
import saveArticleDetail from '@/app/modules/articles/saveArticleDetail/saveArticleDetail';
import attachCategories from '@/app/modules/articles/attachCategories/attachCategories';
import getAllArticles from '@/app/modules/articles/getall/getAllArticles';
import getDetail from '@/app/modules/articles/getDetail/getDetail';
import attachArticleDetails from '@/app/modules/articles/attachArticleDetails/attachArticleDetails';
import getArticleByLink from '@/app/modules/articles/getArticleByLink/getArticleByLink';

export default class ArticleWwwController {

  static async getAllArticles(req: Request, res: Response) {
    const { pageAt, searchWord } = req.body;
    const input = { pageAt, searchWord };
    const result = await getAllArticles.execute(input);
    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

  static async getAllArticlesByCategory(req: Request, res: Response) {
    const { pageAt, searchWord } = req.body;
    const input = { pageAt, searchWord };
    const result = await getAllArticles.execute(input);
    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

  @Validate<GetArticleByLinkValidator>(GetArticleByLinkValidator)
  static async getArticleByLink(req: Request, res: Response) {
    const { link } = req.body;
    const input = { link };
    const result = await getArticleByLink.execute(input);
    res.status(HTTP_STATUS_CODE.OK).json(result)
  }
}
