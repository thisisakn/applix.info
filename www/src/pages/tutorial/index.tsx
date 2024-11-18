import { TApiResponse, ITutorial } from 'app/types';
import { RestApi } from 'app/utility/RestApi';

import getConfig from 'next/config'
const { publicRuntimeConfig } = getConfig()

import MainLayout from 'app/components/layouts/MainLayout'
import Header from 'app/components/header';
import NotFound from 'app/components/items/notfound';
import Article from 'app/components/items/Tutorial';
import styles from './TutorialsList.module.css';

import Pagination from 'app/components/pagination/pagination';

const NEXT_PUBLIC_AppDomain = publicRuntimeConfig.NEXT_PUBLIC_AppDomain;

interface IServerSideProps {
  params: {
    parameters: string[]
  }
}

interface IProps {
  params: {
    pageAt: number
    categoryName: string
  }
  serverSideData: {
    data: ITutorial[],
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
  const pageAt = _parameters[0] || 1;

  const parameters = {
    pageAt: (pageAt || 1) as number,
    orderBy: 1,
    orderType: 'desc',
    // searchWord: searchWord,
    limit: 6
  }
  const result = await RestApi.post('api/v1/www/articles/list', parameters) as TApiResponse<ITutorial>
  if (result.statusCode === 200) {
    const serverSideData = result.data;
    return { props: { serverSideData, params: { pageAt }, statusCode: result.statusCode } }
  }
  else {
    // const serverSideData = result.data;
    return { props: { serverSideData: { data: { articles: [], } }, params: { pageAt }, statusCode: result.statusCode } }
  }

}

export default function TutorialIndex(props: IProps) {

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

  const articlesData = articles.map((article: ITutorial) => <Article css="marginTop20px" item={article} key={"listSmallItem" + article._id} />);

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

      <div className={styles.PaginationContainer}>
        <Pagination
          paginate={paginate}
          // styles={styles}
          root={`/tutorial/page/`}
          // page_at={paginate?.page_at || 1}
          clickEvent={(e: React.MouseEvent<HTMLElement>, i: number) => {
            e.preventDefault();
            document.location = `tutorial/page/${i}`
          }}
        />
      </div>
      {/* End Body */}
    </MainLayout>
  )
}
