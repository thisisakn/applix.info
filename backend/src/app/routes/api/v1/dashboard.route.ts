
import type { Request, Response, NextFunction } from 'express';
import { isAuthorizeAccess } from '@/app/middlewares';

import Routers from '@/core/route'
import { REQUEST_METHODS, HTTP_CONFIG } from '@/config';

const { GET, POST, DELETE, PUT } = REQUEST_METHODS;
const { UPLOAD_FILE_DIR } = HTTP_CONFIG;
const routers = new Routers();

import {
  getHomeDataMock, articleDetailMock,
  Articles,
  Categories

} from '@/mocks/www.mocks';


const getArticleList = (req: Request, res: Response, next?: NextFunction) => {
  const { id } = req.params;
  // const categoryDetail = Categories.find(category => category.name.toLowerCase() === id.toLowerCase());
  const articleList = Articles.filter(article => {
    return true;
  });

  res.status(200).json({
    message: '',
    paginate: {
      page_at: 1,
      total_page: 10,
    },
    data: articleList
  }
  )
}


const getCategoryList = (req: Request, res: Response, next?: NextFunction) => {
  // const articleList = Articles.filter(article => {
  //   return true;
  // });

  res.status(200).json({
    message: '',
    // paginate: {
    //   total_page: 10,
    // },
    data: Categories
  }
  )
}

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
    const fileName = UPLOAD_FILE_DIR + tmpfile.name;
    tmpfile.mv(fileName);
    res.status(200).json({
      message: '',
      fileName: tmpfile.name,
      // tmpfile
    })
  }

}

import ArticleDashboardController from '@/app/controllers/api/v1/dashboard/articleDashboardController'
import CategoryDashboardController from '@/app/controllers/api/v1/dashboard/categoryDashboardController';

export default routers
  .addPrefix('/api/v1/dashboard', (routers) => {
    routers
      .addRoute([POST], '/image/upload', [uploadImage])

      .addPrefix('/article', (routers) => {
        routers
          // .addRoute([POST], '/list', [getArticleList])
          .addRoute([POST], '/list', [ArticleDashboardController.getAllArticles])
          .addRoute([POST], '/save', [ArticleDashboardController.saveArticle])
          .addRoute([POST], '/detail', [ArticleDashboardController.getDetail])
          .addRoute([POST], '/detail/save', [ArticleDashboardController.saveArticleDetail])
          .addRoute([POST], '/attach/category', [ArticleDashboardController.attachCategory])
        return routers;
      })

      .addPrefix('/category', (routers) => {
        routers
          // .addRoute([POST], '/list', [getArticleList])
          .addRoute([POST], '/list', [CategoryDashboardController.getCategoryList])
          .addRoute([POST], '/save', [CategoryDashboardController.saveCategory])
        return routers;
      })

    return routers;
  })
