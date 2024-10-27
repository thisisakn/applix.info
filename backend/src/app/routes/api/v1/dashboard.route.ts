
import type { Request, Response, NextFunction } from 'express';
import { isAuthorizeAccess } from '@/app/middlewares';

import Routers from '@/core/route'
import { REQUEST_METHODS } from '@/config';

const { GET, POST, DELETE, PUT } = REQUEST_METHODS;
const routers = new Routers();

import {
  getHomeDataMock, articleDetailMock,
  Articles,
  Categories

} from '@/mocks/www.mocks';
const testFun = (req: Request, res: Response, next?: NextFunction) => {
  res.status(200).json(getHomeDataMock)
}

const articleDetailFun = (req: Request, res: Response, next?: NextFunction) => {
  const { link } = req.params;

  const articleDetail = Articles.find(article => article.link === link && article.status === 1);

  res.status(200).json({
    result: {
      article: articleDetail,
      latestArticles: Articles.slice(0, 4)

    }
  })
}

const getArticleListByCategory = (req: Request, res: Response, next?: NextFunction) => {
  const { id } = req.params;
  const categoryDetail = Categories.find(category => category.name.toLowerCase() === id.toLowerCase());
  const articleList = Articles.filter(article => {
    return true;
  });

  res.status(200).json({
    message: '',
    paginate: {
      total_page: 10,
    },
    data: {
      categoryDetail,
      articles: articleList
    }
  }
  )
}

const getArticleList = (req: Request, res: Response, next?: NextFunction) => {
  const { id } = req.params;
  // const categoryDetail = Categories.find(category => category.name.toLowerCase() === id.toLowerCase());
  const articleList = Articles.filter(article => {
    return true;
  });

  res.status(200).json({
    message: '',
    paginate: {
      total_page: 10,
    },
    data: articleList
  }
  )
}

export default routers
  .addPrefix('/api/v1/dashboard/article', (routers) => {
    routers
      .addRoute([POST], '/list', [getArticleList])
    return routers;
  })
