import Routers from '@/core/route'
import { REQUEST_METHODS } from '@/config';

const { GET, POST, DELETE, PUT } = REQUEST_METHODS;

import ImageController from '@/app/controllers/api/v1/images/ImageController';

export default new Routers()
  .addPrefix('/api/v1/images', (routers) => {
    routers
    .addRoute([GET], '/*', [ImageController.getImage])
    return routers;
  });
