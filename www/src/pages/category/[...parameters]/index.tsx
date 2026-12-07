import { TApiResponse, ITutorial, ICategory } from 'app/types';
import { RestApi } from 'app/utility/RestApi';

import getConfig from 'next/config'
const { publicRuntimeConfig } = getConfig()

import MainLayout from 'app/components/layouts/MainLayout'
import Header from 'app/components/header';
import NotFound from 'app/components/items/notfound';
import Article from 'app/components/items/Tutorial';
import styles from './CategoryArticle.module.css';

import Pagination from 'app/components/pagination/pagination';

const NEXT_PUBLIC_ImageDomain = publicRuntimeConfig.NEXT_PUBLIC_ImageDomain;
const NEXT_PUBLIC_AppDomain = publicRuntimeConfig.NEXT_PUBLIC_AppDomain;

interface IServerSideProps {
  params: {
    parameters: string[]
  }
}

type TArticleListByCategory = {
  category: ICategory,
  articles: ITutorial[]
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
  const _parameters = props.params.parameters;
  let pageAt: number = 1;
  const categoryName = _parameters[0];
  if (_parameters.length > 1) {
    pageAt = _parameters[1] as unknown as number
  }

  const parameters = {
    pageAt: pageAt,
    categoryName: categoryName,
    limit: 6
  }
  const result: TApiResponse<TArticleListByCategory> = await RestApi.post('api/v1/www/articles/list/by-category', parameters) as TApiResponse<TArticleListByCategory>
  if (result.statusCode === 200) {
    return { props: { serverSideData: result.data, params: { pageAt, categoryName }, statusCode: result.statusCode } }
  }
  else {
    // const serverSideData = result.data;
    return { props: { serverSideData: { data: { articles: {}, category: {} } }, params: { pageAt, categoryName }, statusCode: result.statusCode } }
  }

}

//const Category: NextPage = (output) => {
function Category(props: IProps) {

  const { serverSideData: { data: { articles, category }, paginate }, statusCode } = props;

  if (statusCode != 200) {
    return (
      <MainLayout title="Aung Kyaw Nyunt"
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

  const articlesData = articles.map((article: ITutorial) => <Article css="marginTop20px" item={article} key={"listiemsmall" + article._id} />);

  return (
    <MainLayout
      title="Aung Kyaw Nyunt"
      head={
        <Header
          title={category.name + " Tutorial"}
          description={category.description}
          image={NEXT_PUBLIC_ImageDomain + category.image}
          url={NEXT_PUBLIC_AppDomain + "category/" + category.name + "/" + paginate.pageAt}
        />
      }
    >
      {/* Start Header */}
      <div className={styles.CategoryDetailHeader}>
        <div className={styles.CategoryeDetailHeaderInner}>
          <div className={styles.CategoryTitle}>{category.name} Tutorials</div>
          <div className={styles.CategoryDescription}
            dangerouslySetInnerHTML={{
              __html: category.description
            }}
          ></div>
        </div>
      </div>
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
          root={`/category/${category.name}`}
          // page_at={paginate?.page_at || 1}
          clickEvent={(e: React.MouseEvent<HTMLElement>, i: number) => {
            e.preventDefault();
            document.location = `category/${category.name}/${i}`
          }}
        />
      </div>
      {/* End Body */}
    </MainLayout>
  )
}

export default Category
