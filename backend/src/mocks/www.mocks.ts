import { mockArticleCategory, TArticleCategory } from './articleCategory.mocks'
import { mockArticleDetails } from './articleDetail.mocks'
import { mockArticles } from './article.mocks'
import { mockAuthors } from './author.mocks'
import { mockCategories } from './category.mocks'
export const Categories = mockCategories;
type TArticle = {
  id: number;
  title: string;
  link: string;
  image: string;
  intro: string;
  meta_tag: string;
  description: string;
  author_id: number;
  created_at: string;
  updated_at: string;
  deleted_at: string;

  categories?: any,
  articleDetail?: any,
};

export const Articles = mockArticles.map((article: TArticle): TArticle => {
  article.categories = mockCategories.filter(category => {
    // mockArticleCategory.category_id === category.id
    const tmpCategories = mockArticleCategory.filter((articleCategory: TArticleCategory) => articleCategory.category_id === category.id && article.id === articleCategory.article_id)
    console.log('tmpCategories', tmpCategories, category)
    if (tmpCategories.length > 0) {
      console.log('hello')
      return true;
    }
    else {
      return false;
    }
  })

  article.articleDetail = mockArticleDetails.filter(articleDetail => articleDetail.article_id === article.id)

  // console.log('article.articleDetail', article.articleDetail.length)
  return article;
}).reverse();


const latestArticles = Articles;
// const latestArticles = [
//   {
//     id: "1",
//     title: "this is title",
//     image: 'media/tmp.jpg',
//     link: "test",
//     intro: "this is intro<br/>akn",
//     created_at: "this is created at",
//     categories: []
//   },
//   {
//     id: "2",
//     title: "this is title",
//     image: 'media/tmp.jpg',
//     link: "http://www.google.com",
//     intro: "this is intro<br/>akn",
//     created_at: "this is created at",
//     categories: []
//   },
//   {
//     id: "3",
//     title: "this is title",
//     image: 'media/tmp.jpg',
//     link: "http://www.google.com",
//     intro: "this is intro<br/>akn",
//     created_at: "this is created at",
//     categories: []
//   },
//   {
//     id: "4",
//     title: "this is title",
//     image: 'media/tmp.jpg',
//     link: "http://www.google.com",
//     intro: "this is intro<br/>akn",
//     created_at: "this is created at",
//     categories: []
//   }
// ]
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
    articleDetail: [
      /*
      type
        1 for image, 
        2 for code, 
        3 for single code.
        4 for text, 
        5 for movie.
      */
      {
        type: '3',
        title: 'this is tiltle for type 3',
        description: 'this is description',
        before_description: 'this is before desc',
        after_description: 'this is after desc',
        value: 'this is value'
      },
      {
        type: '2',
        title: 'this is tiltle for type 2',
        description: 'this is description',
        before_description: 'this is before desc',
        after_description: 'this is after desc',
        value: 'b890403b678f81414f24f2f7570dd939'
      },
      {
        type: '1',
        title: 'this is tiltle for type 2',
        description: 'this is description',
        before_description: 'this is before desc',
        after_description: 'this is after desc',
        value: 'https://docs.aws.amazon.com/images/whitepapers/latest/aws-vpc-connectivity-options/images/aws-direct-connect-transit-gateway-site-to-site-vpn-public-vif.png'
      },
      {
        type: '4',
        title: 'this is tiltle for type 2',
        description: 'this is description',
        before_description: 'this is before desc',
        after_description: 'this is after desc',
        value: 'The request body is the payload of the request: its the thing the client is sending to the server.You cannot include a body with GET requests, but its useful for requests that send content to the server, such as POST or PUT requests.For example, if you want to upload a file to the server, you might make a POST request and include the file as the request body.'
      }
    ],
    latestArticles
  }
}