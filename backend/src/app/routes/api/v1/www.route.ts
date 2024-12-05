
import type { Request, Response, NextFunction } from 'express';
import { isAuthorizeAccess } from '@/app/middlewares';

import Routers from '@/core/route'
import { REQUEST_METHODS } from '@/config';

const { GET, POST, DELETE, PUT } = REQUEST_METHODS;
const routers = new Routers();

import ArticleController from '@/app/controllers/api/v1/www/ArticleController';

export default routers
  .addPrefix('/api/v1/www', (routers) => {
    routers
      .addPrefix('/articles', (routers) => {
        routers
          .addRoute([POST], '/list', [ArticleController.getAllArticles])
          .addRoute([POST], '/list/by-category', [ArticleController.getAllArticlesByCategory])
          .addRoute([POST], '/get-article-by-link', [ArticleController.getArticleByLink])
          .addRoute([POST], '/get-count', [ArticleController.getCount])
        return routers;
      })
      .addPrefix('/category', (routers) => {
        routers
          .addRoute([POST], '/list', [ArticleController.getCategoryList])
        return routers;
      })

    return routers;
  })
