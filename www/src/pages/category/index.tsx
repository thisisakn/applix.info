import Link from 'next/link'

import { TApiResponse, ICategory } from 'app/types';
import { RestApi } from 'app/utility/RestApi';

import getConfig from 'next/config'
const { publicRuntimeConfig } = getConfig()

import MainLayout from 'app/components/layouts/MainLayout'
import Header from 'app/components/header';
import NotFound from 'app/components/items/notfound';
// import Article from 'app/components/items/Tutorial';
import styles from './CategoryList.module.css';


const NEXT_PUBLIC_AppDomain = publicRuntimeConfig.NEXT_PUBLIC_AppDomain;

interface IServerSideProps {
  params: {
    parameters: string[]
  }
}

interface IProps {
  params: {
    pageAt?: number
    categoryName?: string
  }
  serverSideData: {
    data: ICategory[],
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
  const result = await RestApi.post('api/v1/www/category/list', parameters) as TApiResponse<ICategory>
  if (result.statusCode === 200) {
    const serverSideData = result.data;
    return { props: { serverSideData, statusCode: result.statusCode } }
  }
  else {
    // const serverSideData = result.data;
    return { props: { serverSideData: { data: [] }, statusCode: result.statusCode } }
  }

}

export default function TutorialIndex(props: IProps) {

  const { serverSideData: { data: categories }, statusCode } = props;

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

  const categoryElements = categories.map((category: ICategory) => {
    return <Link key={"categoryElemetns" + category._id} className={styles.CategoryContainer} href={'category/' + category.name}><label className={styles.categoryName}>{category.name}</label></Link>
  });

  return (
    <MainLayout title=""
      head={
        <Header
          title={" Tutorial"}
          description={'this is des'}
          // image={NEXT_PUBLIC_ImageDomain + category.image}
          url={NEXT_PUBLIC_AppDomain + "category"}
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
      <div className={styles.MainContainer}>
        <div className={styles.DescriptionContainer}>
          Browse through our diverse range of tutorial categories designed to help you learn new skills and expand your knowledge.<br />
          Whether you&#39;re interested in web development, design, data science, or business,
          <br />you&#39;ll find step-by-step guides and expert resources to guide you every step of the way. Choose a category and start learning today!
        </div>
        <div className={styles.MainContainerInner}>
          {categoryElements}
        </div>

      </div>

      {/* End Body */}
    </MainLayout>
  )
}
