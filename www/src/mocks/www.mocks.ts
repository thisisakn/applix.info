import { mockArticles } from './article.mocks'
import { mockCategories } from './category.mocks'
import { normalizeMockId } from './mockId'
export const Categories = mockCategories;
type TArticle = Omit<(typeof mockArticles)[number], '_id'> & {
  _id: string;
};

export const Articles: TArticle[] = mockArticles
  .map((article) => ({
    ...article,
    _id: normalizeMockId(article._id),
  }))
  .reverse();


const latestArticles = Articles.filter(article => article.status === 1);

export const getHomeDataMock = {
  message: '',
  data: {
    latestArticles
  }
}

export const articleDetailMock = {
  message: '',
  result: {
    article: {
      title: 'this is article title',
      meta_tag: ' this is article meta tag',
      intro: 'thi sis artifle intro',
      image: 'media/tmp.jpg',
      created_at: '20 October 2024',
      categories: [
        {
          id: 1,
          name: 'PHP',
        },
        {
          id: 2,
          name: 'AWS',
        }
      ],
    },
    // articleDetail: [
    //   /*
    //   type
    //     1 for image, 
    //     2 for code, 
    //     3 for single code.
    //     4 for text, 
    //     5 for movie.
    //   */
    //   {
    //     type: '3',
    //     title: 'this is tiltle for type 3',
    //     description: 'this is description',
    //     before_description: 'this is before desc',
    //     after_description: 'this is after desc',
    //     value: 'this is value'
    //   },
    //   {
    //     type: '2',
    //     title: 'this is tiltle for type 2',
    //     description: 'this is description',
    //     before_description: 'this is before desc',
    //     after_description: 'this is after desc',
    //     value: 'b890403b678f81414f24f2f7570dd939'
    //   },
    //   {
    //     type: '1',
    //     title: 'this is tiltle for type 2',
    //     description: 'this is description',
    //     before_description: 'this is before desc',
    //     after_description: 'this is after desc',
    //     value: 'https://docs.aws.amazon.com/images/whitepapers/latest/aws-vpc-connectivity-options/images/aws-direct-connect-transit-gateway-site-to-site-vpn-public-vif.png'
    //   },
    //   {
    //     type: '4',
    //     title: 'this is tiltle for type 2',
    //     description: 'this is description',
    //     before_description: 'this is before desc',
    //     after_description: 'this is after desc',
    //     value: 'The request body is the payload of the request: its the thing the client is sending to the server.You cannot include a body with GET requests, but its useful for requests that send content to the server, such as POST or PUT requests.For example, if you want to upload a file to the server, you might make a POST request and include the file as the request body.'
    //   }
    // ],
    latestArticles
  }
}