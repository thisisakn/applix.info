
import type { Request, Response, NextFunction } from 'express';
import { isAuthorizeAccess } from '@/app/middlewares';

import Routers from '@/core/route'
import { REQUEST_METHODS, HTTP_CONFIG } from '@/config';

const { GET, POST, DELETE, PUT } = REQUEST_METHODS;
const { UPLOAD_FILE_DIR } = HTTP_CONFIG;
const routers = new Routers();

const uploadImage = (req: Request, res: Response, next?: NextFunction) => {
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');

  res.header('Access-Control-Allow-Origin', 'http://localhost:4003');
  console.log('req.', req.body)
  const files = req.files;
  type TFile = {
    name?: string,
    mimetype: string,
    data: Buffer
    mv: any
  };
  const tmpfile = files?.imgFile as any as TFile;
  // let extenstions = {
  //   'image/png': '.png',
  //   'image/jpg': '.jpg',
  //   'image/jpeg': '.jpeg'
  // }

  // let tmpExt = extenstions[tmpfile.mimetype] ? extenstions[tmpfile.mimetype] : '.png';
  if (tmpfile) {
    const fileName = Date.now() + '-' + tmpfile.name?.replace(/ /g, "-")
    const filePath = UPLOAD_FILE_DIR + fileName;
    console.log('filePath', filePath)
    tmpfile.mv(filePath);
    res.status(200).json({
      message: '',
      fileName: fileName,
      // tmpfile
    })
  }

}

import ArticleDashboardController from '@/app/controllers/api/v1/dashboard/articleDashboardController';
import TutorialController from '@/app/controllers/api/v1/dashboard/TutorialController';
import CategoryDashboardController from '@/app/controllers/api/v1/dashboard/categoryDashboardController';
import AuthController from '@/app/controllers/api/v1/dashboard/authController';

import { isDashboardUser } from '@/app/middlewares/isDashboardUser';

export default routers
  .addPrefix('/api/v1/dashboard', (routers) => {
    routers
      .addRoute([POST], '/login', [AuthController.dashboardLogin])
      .addRoute([POST], '/image/upload', [isDashboardUser, uploadImage])

      .addPrefix('/article', (routers) => {
        routers
          .addRoute([POST], '/list', [isDashboardUser, ArticleDashboardController.getAllArticles])
          .addRoute([POST], '/save', [isDashboardUser, ArticleDashboardController.saveArticle])
          .addRoute([POST], '/detail', [isDashboardUser, ArticleDashboardController.getDetail])
          .addRoute([POST], '/detail/save', [isDashboardUser, ArticleDashboardController.saveArticleDetail])
          .addRoute([POST], '/detail/delete', [isDashboardUser, ArticleDashboardController.deleteArticleDetail])
          .addRoute([POST], '/attach/category', [isDashboardUser, ArticleDashboardController.attachCategory])
        return routers;
      })

      .addPrefix('/tutorial', (routers) => {
        routers
          .addRoute([POST], '/list', [isDashboardUser, ArticleDashboardController.getAllArticles])
          .addRoute([POST], '/save', [isDashboardUser, TutorialController.save])
          .addRoute([POST], '/detail', [isDashboardUser, ArticleDashboardController.getDetail])
          .addRoute([POST], '/detail/save', [isDashboardUser, ArticleDashboardController.saveArticleDetail])
          .addRoute([POST], '/attach/category', [isDashboardUser, ArticleDashboardController.attachCategory])
        return routers;
      })

      .addPrefix('/category', (routers) => {
        routers
          .addRoute([POST], '/list', [isDashboardUser, CategoryDashboardController.getCategoryList])
          .addRoute([POST], '/save', [isDashboardUser, CategoryDashboardController.saveCategory])
        return routers;
      })

    return routers;
  })
