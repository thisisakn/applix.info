import Routers from '@/core/route'

import ArticleDashboardController from '@/app/controllers/api/v1/dashboard/articleDashboardController';
import TutorialController from '@/app/controllers/api/v1/dashboard/TutorialController';
import CategoryDashboardController from '@/app/controllers/api/v1/dashboard/categoryDashboardController';
import AuthController from '@/app/controllers/api/v1/dashboard/authController';

import { uploadImage } from '@/app/utilities/index';
import { isDashboardUser } from '@/app/middlewares/isDashboardUser';
import { REQUEST_METHODS } from '@/config';

const { POST } = REQUEST_METHODS;
const routers = new Routers();

export default routers
  .addPrefix('/api/v1/dashboard', (routers) => {
    return routers
      .addRoute([POST], '/login', [AuthController.dashboardLogin])
      .addRoute([POST], '/image/upload', [isDashboardUser, uploadImage])

      .addPrefix('/article', (routers) => {
        return routers
          .addRoute([POST], '/list', [isDashboardUser, ArticleDashboardController.getAllArticles])
          .addRoute([POST], '/save', [isDashboardUser, ArticleDashboardController.saveArticle])
          .addRoute([POST], '/detail', [isDashboardUser, ArticleDashboardController.getDetail])
          .addRoute([POST], '/detail/save', [isDashboardUser, ArticleDashboardController.saveArticleDetail])
          .addRoute([POST], '/detail/delete', [isDashboardUser, ArticleDashboardController.deleteArticleDetail])
          .addRoute([POST], '/attach/category', [isDashboardUser, ArticleDashboardController.attachCategory]);
      })

      .addPrefix('/tutorial', (routers) => {
        return routers
          .addRoute([POST], '/list', [isDashboardUser, ArticleDashboardController.getAllArticles])
          .addRoute([POST], '/save', [isDashboardUser, TutorialController.save])
          .addRoute([POST], '/detail', [isDashboardUser, ArticleDashboardController.getDetail])
          .addRoute([POST], '/detail/save', [isDashboardUser, ArticleDashboardController.saveArticleDetail])
          .addRoute([POST], '/attach/category', [isDashboardUser, ArticleDashboardController.attachCategory]);
      })

      .addPrefix('/category', (routers) => {
        return routers
          .addRoute([POST], '/list', [isDashboardUser, CategoryDashboardController.getCategoryList])
          .addRoute([POST], '/list/pagination', [isDashboardUser, CategoryDashboardController.getCategoryListPagination])
          .addRoute([POST], '/save', [isDashboardUser, CategoryDashboardController.saveCategory]);
      });
  });
