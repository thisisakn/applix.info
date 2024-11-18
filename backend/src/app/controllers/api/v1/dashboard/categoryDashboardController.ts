import type { Request, Response } from 'express';
import { HTTP_STATUS_CODE } from '@/config';

import saveCategory from '@/app/modules/categories/save/saveCategory';
import GetCategories from '@/app/modules/categories/getCategoryList/GetCategoryList';

export default class CategoryDashboardController {
  static async saveCategory(req: Request, res: Response) {
    const { _id, name, description, meta, parent_id } = req.body;
    const input = { _id, name, description, meta, parent_id };

    const result = await saveCategory.execute(input);

    res.status(HTTP_STATUS_CODE.OK).json(result)
  }

  static async getCategoryList(req: Request, res: Response) {
    // const { _id, name, description, meta, parent_id } = req.body;
    // const input = { _id, name, description, meta, parent_id };

    const result = await GetCategories.execute();

    res.status(HTTP_STATUS_CODE.OK).json(result)
  }
}