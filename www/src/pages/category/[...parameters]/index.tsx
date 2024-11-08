//import type { NextPage } from 'next';
import { useRouter } from 'next/router'

import { TApiResponse, TArticle, TCategory } from 'app/types';
import { RestApi } from 'app/utility/RestApi';

import getConfig from 'next/config'
const { serverRuntimeConfig, publicRuntimeConfig } = getConfig()
import Gist from "react-gist";

import MainLayout from '../../../components/layouts/mainlayout'
import Header from '../../../components/header';
import NotFound from '../../../components/items/notfound';
import Article from '../../../components/items/article';
import styles from '../../../styles/CategoryArticle.module.css';

import Pagination from '../../../components/pagination';

const NEXT_PUBLIC_ImageDomain = publicRuntimeConfig.NEXT_PUBLIC_ImageDomain;
const NEXT_PUBLIC_AppDomain = publicRuntimeConfig.NEXT_PUBLIC_AppDomain;

interface IServerSideProps {
  params: {
    parameters: string[]
  }
}

type TArticleListByCategory = {
  category: TCategory,
  articles: TArticle[]
}

interface IProps {
  params: {
    pageAt: number
    categoryName: string
  }
  serverSideData: TArticleListByCategory
}
export async function getServerSideProps(props: IServerSideProps) {
  // Fetch data from external API
  let _parameters = props.params.parameters;
  let pageAt = 1;
  let categoryName = _parameters[0];
  if (_parameters.length > 1) {
    _parameters[1]
  }

  const parameters = {
    pageAt: pageAt,
    name: categoryName
  }
  const result = await RestApi.post('api/v1/www/articles/list/by-category', parameters) as TApiResponse<TArticleListByCategory>

  const serverSideData = result.data;
  console.log('serverSideData', serverSideData)
  return { props: { serverSideData, params: { pageAt, categoryName } } }
}

//const Category: NextPage = (output) => {
function Category(props: IProps) {

  return <MainLayout title="haha"
    head={
      <Header
        title={" Tutorial"}
        description={''}
        image={''}
        url={''}
      />
    }
  >
    <div>test</div>
  </MainLayout>
  // const router = useRouter()
  // const { params } = props
  // let { pageAt, categoryName } = params;

  // // let jsonResult = serverSideData;
  // // console.log('code');
  // // console.log(jsonResult.code);
  // // console.log('code');
  // // if (jsonResult.code !== 200) {
  // //   return (
  // //     <MainLayout title="haha"
  // //       head={
  // //         <Header
  // //           title="Article Not Found"

  // //         />
  // //       }
  // //     >
  // //       <NotFound message="Category Not Found" />
  // //     </MainLayout>
  // //   )
  // // }
  // console.log('jsonResult', jsonResult)
  // let categoryDetail = jsonResult.data.categoryDetail;
  // let articles = jsonResult.data.articles;
  // let paginate = jsonResult.paginate;

  // if (articles.length % 3 == 1) articles = articles.concat([1, 2]);
  // if (articles.length % 3 == 2) articles = articles.concat([1]);
  // let articlesData = articles.map((element, index) => {
  //   if (Number.isInteger(element)) {
  //     return <div key={"empty" + element} className="emptyContainer" ></div>
  //   }
  //   else {
  //     return <Article css="marginTop20px" item={element} key={"listiemsmall" + index} />
  //   }

  // });


  // return (
  //   <MainLayout title="haha"
  //     head={
  //       <Header
  //         title={categoryDetail.name + " Tutorial"}
  //         description={categoryDetail.description}
  //         image={NEXT_PUBLIC_ImageDomain + categoryDetail.image}
  //         url={NEXT_PUBLIC_AppDomain + "category/" + categoryName + "/" + pageAt}
  //       />
  //     }
  //   >
  //     {/* Start Header */}
  //     <div className={styles.CategoryDetailHeader}>
  //       <div className={styles.CategoryeDetailHeaderInner}>
  //         <div className={styles.CategoryTitle}>{categoryDetail.name} Tutorials</div>
  //         <div className={styles.CategoryDescription}
  //           dangerouslySetInnerHTML={{
  //             __html: categoryDetail.description
  //           }}
  //         ></div>
  //       </div>
  //     </div>
  //     {/* End Header */}
  //     <div className="bodyAdvertisement">

  //     </div>
  //     {/* Start Body */}
  //     <div className={styles.CategoryBody}>
  //       <div className={styles.CategoryBodyInner}>
  //         {articlesData}
  //       </div>

  //     </div>

  //     <div className={styles.CategoryPaginationContainer}>
  //       <Pagination paginate={paginate} styles={styles} root={"/category/" + _categoryId} page_at={_pageAt} />
  //     </div>
  //     {/* End Body */}

  //   </MainLayout>
  // )
}

export default Category
