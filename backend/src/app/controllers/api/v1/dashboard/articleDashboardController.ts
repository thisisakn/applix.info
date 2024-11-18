import type { Request, Response } from 'express';
import { HTTP_STATUS_CODE } from '@/config';

import { Validate } from '@/core/decorators';

import saveArticle, { SaveArticleValidator } from '@/app/modules/articles/save/saveArticle';
import saveArticleDetail from '@/app/modules/articles/saveArticleDetail/saveArticleDetail';
import attachCategories from '@/app/modules/articles/attachCategories/attachCategories';
import getAllArticles from '@/app/modules/articles/getall/getAllArticles';
import getDetail from '@/app/modules/articles/getDetail/getDetail';
import attachArticleDetails from '@/app/modules/articles/attachArticleDetails/attachArticleDetails';
import DeleteArticleDetail, { DeleteArticleDetailValidator } from '@/app/modules/articles/deleteArticleDetail/DeleteArticleDetail';

export default class ArticleDashboardController {

  @Validate<SaveArticleValidator>(SaveArticleValidator)
  static async saveArticle(req: Request, res: Response) {
    const { _id, title, status, metaTag, intro, description, image, link, isFeatured } = req.body;
    const input = { _id, title, status, metaTag, intro, description, image, link, isFeatured };
    console.log('isFeatured', isFeatured)
    const result = await saveArticle.execute(input);

    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

  static async getDetail(req: Request, res: Response) {
    const { _id } = req.body;
    const input = { _id };

    // const result = await attachCategories.execute(input);
    const result = await getDetail.execute(input);
    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

  static async saveArticleDetail(req: Request, res: Response) {
    const { _id, type, asc_index, title, value, before_description, after_description, articleId } = req.body;
    const input = { _id, type, asc_index, title, value, before_description, after_description, articleId };

    const result = await saveArticleDetail.execute(input);

    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

  @Validate<DeleteArticleDetailValidator>(DeleteArticleDetailValidator)
  static async deleteArticleDetail(req: Request, res: Response) {
    const { _id, articleId } = req.body;
    const input = { _id, articleId };

    const result = await DeleteArticleDetail.execute(input);

    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

  static async attachCategory(req: Request, res: Response) {
    const { _id, categories } = req.body;
    const input = { _id, categories };

    const result = await attachCategories.execute(input);

    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

  static async attachArticleDetails(req: Request, res: Response) {
    const { _id, articleDetails } = req.body;
    const input = { _id, articleDetails };

    const result = await attachArticleDetails.execute(input);

    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

  static async getAllArticles(req: Request, res: Response) {
    const { pageAt, searchWord } = req.body;
    const input = { pageAt, searchWord };

    // const result = await attachCategories.execute(input);
    const result = await getAllArticles.execute(input);
    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

}