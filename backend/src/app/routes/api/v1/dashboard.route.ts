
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

export default routers
  .addPrefix('/api/v1/dashboard/article', (routers) => {
    routers
      .addRoute([POST], '/list', [getArticleList])
    return routers;
  })
  .addPrefix('/api/v1/dashboard/category', (routers) => {
    routers
      .addRoute([POST], '/list', [getCategoryList])
    return routers;
  })
