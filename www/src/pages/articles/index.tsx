import { TApiResponse, TArticle, TCategory } from 'app/types';
import { RestApi } from 'app/utility/RestApi';

import getConfig from 'next/config'
const { publicRuntimeConfig } = getConfig()

import MainLayout from 'app/components/layouts/mainlayout'
import Header from 'app/components/header';
import NotFound from 'app/components/items/notfound';
import Article from 'app/components/items/article';
import styles from './ArticleList.module.css';

import Pagination from 'app/components/pagination/pagination';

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
  serverSideData: {
    data: TArticleListByCategory,
    paginate: {
      total: number,
      pageAt: number,
      totalPages: number
    }
  },
  statusCode: number
}
export async function getServerSideProps(props: IServerSideProps) {
  // Fetch data from external API
  const _parameters = props.params?.parameters ? props.params?.parameters : [];
  console.log('_parameters', _parameters)
  let pageAt = _parameters[0] || 1;
  // const categoryName = _parameters[0];
  // if (_parameters.length > 1) {
  //   pageAt = _parameters[1] as any as number
  // }

  const parameters = {
    pageAt: (pageAt || 1) as number,
    orderBy: 1,
    orderType: 'desc',
    // searchWord: searchWord,
    limit: 6
  }
  console.log('parameters', parameters)
  const result = await RestApi.post('api/v1/www/articles/list', parameters) as TApiResponse<TArticleListByCategory>
  console.log('result', result)
  if (result.statusCode === 200) {
    const serverSideData = result.data;
    return { props: { serverSideData, params: { pageAt }, statusCode: result.statusCode } }
  }
  else {
    // const serverSideData = result.data;
    return { props: { serverSideData: { data: { articles: {}, } }, params: { pageAt }, statusCode: result.statusCode } }
  }

}

//const Category: NextPage = (output) => {
export default function ArticlesList(props: IProps) {

  const { serverSideData: { data: articles, paginate }, statusCode } = props;

  if (statusCode != 200) {
    return (
      <MainLayout title=""
        head={
          <Header
            title="Article Not Found"

          />
        }
      >
        <NotFound message="Oops!  I may have chewed up the power cord." />
      </MainLayout>
    )
  }

  const articlesData = articles.map((article: TArticle) => <Article css="marginTop20px" item={article} key={"listiemsmall" + article._id} />);
  // const articlesData = articles.map((article: TArticle) => <div>hello</div>);

  return (
    <MainLayout title=""
      head={
        <Header
          title={" Tutorial"}
          description={'this is des'}
          // image={NEXT_PUBLIC_ImageDomain + category.image}
          url={NEXT_PUBLIC_AppDomain + "articles/" + paginate.pageAt}
        />
      }
    >
      {/* Start Header */}
      {/* <div className={styles.CategoryDetailHeader}>
        <div className={styles.CategoryeDetailHeaderInner}>
          <div className={styles.CategoryTitle}>{category.name} Tutorials</div>
          <div className={styles.CategoryDescription}
            dangerouslySetInnerHTML={{
              __html: category.description
            }}
          ></div>
        </div>
      </div> */}
      {/* End Header */}
      <div className="bodyAdvertisement">

      </div>
      {/* Start Body */}
      <div className={styles.CategoryBody}>
        <div className={styles.CategoryBodyInner}>
          {articlesData}
        </div>

      </div>

      <div className={styles.CategoryPaginationContainer}>
        <Pagination
          paginate={paginate}
          // styles={styles}
          root={`/articles/`}
          // page_at={paginate?.page_at || 1}
          clickEvent={(e: React.MouseEvent<HTMLElement>, i: number) => {
            e.preventDefault();
            document.location = `articles/${i}`
          }}
        />
      </div>
      {/* End Body */}
    </MainLayout>
  )
}
