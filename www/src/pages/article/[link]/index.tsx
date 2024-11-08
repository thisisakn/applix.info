import Image from 'next/image'
//import type { NextPage } from 'next';
import { useRouter } from 'next/router'
import Link from 'next/link'
// import Script from 'next/script'

import Gist from "react-gist";

import MainLayout from 'app/components/layouts/mainlayout'
import Header from 'app/components/header';
// import NotFound from 'app/components/items/notfound';
import RelatedArticle from 'app/components/items/relatedArticle';
import styles from 'app/styles/ArticleDetail.module.css';

// import HorizonalAdsense from 'app/components/googleAdsense/HorizonalAdsense';

import getConfig from 'next/config'
const { publicRuntimeConfig } = getConfig()

const NEXT_PUBLIC_ImageDomain = publicRuntimeConfig.NEXT_PUBLIC_ImageDomain;
const NEXT_PUBLIC_AppDomain = publicRuntimeConfig.NEXT_PUBLIC_AppDomain;

import { TApiResponse, TArticle, TArticleDetail } from 'app/types';
import { RestApi } from 'app/utility/RestApi';

// import SquareAdsense from 'app/components/googleAdsense/SquareAdsense';

interface IServierSideProps {
  params: {
    link: string
  }
}

interface IProps {
  article: TArticle
  latestArticles: TArticle[]
}
interface IArticleDetailElements {
  articleDetail: TArticleDetail
}

export async function getServerSideProps(props: IServierSideProps) {
  // Fetch data from external API
  const { link } = props.params;
  // let _url = serverRuntimeConfig.NEXT_PUBLIC_ApiDomain + 'api/v1/www/article/' + _postId;
  // const res = await fetch(_url, { method: 'POST' })
  // console.log('res=>', res)
  // const data = await res.json()
  // //const data = jsonResult.data;
  // console.log(data)
  // // Pass data to the page via props
  // return { props: { data } }
  const parameters = { link };

  const detailResult = await RestApi.post('api/v1/www/articles/get-article-by-link', parameters) as TApiResponse<TArticle>
  // console.log('detailResult', detailResult)
  const article = detailResult.data;
  const latestArticles: TArticle[] = [];
  return { props: { article, latestArticles } }
}

const ArticleDetailElements = (props: IArticleDetailElements) => {
  const { articleDetail } = props
  /*
  _element.type => 
      1 for image, 
      2 for code, 
      3 for single code.
      4 for text, 
      5 for movie.
      
  */
  switch (articleDetail.type) {
    case 'image': //1: // image
      return (
        <div className="componentArticleDetail">
          <div className="hCaption marginTop5px">{articleDetail.title}</div>
          <div className="marginBottom5px marginTop5px" >{articleDetail.before_description}</div>
          <Image
            src={NEXT_PUBLIC_ImageDomain + articleDetail.value}
            alt={articleDetail.title as string}
            width={0}
            height={0}
            sizes="100vw"
            style={{ width: '100%', height: 'auto' }}
          />
          <div>{articleDetail.after_description}</div>
        </div>
      );
    case 'code'://2: // gist code
      return (
        <div className="componentArticleDetail">
          <div className="hCaption marginTop5px">{articleDetail.title}</div>
          <div className="marginBottom5px marginTop5px" >{articleDetail.before_description}</div>
          <Gist id={articleDetail.value as string} />
          <div>{articleDetail.after_description}</div>
        </div>

      );
    case 'single code'://3: // single code
      return (
        <div className="componentArticleDetail">
          <div className="hCaption marginTop5px">{articleDetail.title}</div>
          <div className="marginBottom5px marginTop5px" >{articleDetail.before_description}</div>
          {/* <div className={styles.DivCode} dangerouslySetInnerHTML={{
            __html: replaceHtml(articleDetail.value)
          }} > */}
          {/* </div> */}
          <code className="codeBlock">{articleDetail.value}</code>
          <div>{articleDetail.after_description}</div>
        </div >

      );
    case 'text'://4: // text
      return (
        <div className="componentArticleDetail">
          <div className="hCaption marginTop5px">{articleDetail.title}</div>
          <div className="marginBottom5px marginTop5px" >{articleDetail.before_description}</div>
          <div dangerouslySetInnerHTML={{
            __html: articleDetail.value as string
          }} >
          </div>
          <div>{articleDetail.after_description}</div>
        </div>
      );

    default:
      return <div>ok</div>
  }

}

function Article(props: IProps) {
  const router = useRouter()
  const { postId } = router.query
  // console.log('data');
  // console.log(data.data);

  // console.log('data');
  const { article, latestArticles } = props;
  // console.log('jsonResult=>', article)

  //  console.log(articleDetail);
  // if (jsonResult.code != 200) {
  //   return (
  //     <MainLayout title="haha"
  //       head={
  //         <Header
  //           title="Article Not Found"

  //         />
  //       }
  //     >
  //       <NotFound message="Article Notaaaaa Found." />
  //     </MainLayout>
  //   )
  // }
  const categories = article.categories.map((element, index) => {
    //   console.log(NEXT_PUBLIC_AppDomain);
    return (index === 0 ?
      <Link key={"abuttoncategory" + element._id} href={NEXT_PUBLIC_AppDomain + "category/" + element.name.toLowerCase()} className="componentArticleAbutton" >
        {element.name}
      </Link>
      :
      <Link key={"abuttoncategory" + element._id} href={NEXT_PUBLIC_AppDomain + "category/" + element.name.toLowerCase()} className="componentArticleAbutton marginLeft5px">
        {element.name}
      </Link>
    );
  });

  const relatedArticles = latestArticles.map((element, index) => {
    return (
      <RelatedArticle item={element} key={"listiemsmall" + index} />
    );
  });

  const articleDetailsElement = article.articleDetails.map((articleDetail: TArticleDetail) => {
    // type => 1 for image, 2 for code, 3 for text, 4 for movie.	
    return (
      <ArticleDetailElements key={articleDetail._id} articleDetail={articleDetail} />
    );
  });

  const authorImage = NEXT_PUBLIC_ImageDomain + 'akn.png'
  return (
    <MainLayout title="haha"
      head={
        <Header
          title={article.title}
          description={article.metaTag || article.intro}
          image={NEXT_PUBLIC_ImageDomain + article.image}
          url={NEXT_PUBLIC_AppDomain + "article/" + postId}
        />
      }
    >
      {/* Start Header */}
      <div className={styles.ArticleDetailHeader}>
        <div className={styles.ArticleDetailHeaderInner}>
          <div className={styles.ArticleDetailHeaderInnerLeft}>
            <Image
              src={NEXT_PUBLIC_ImageDomain + article.image}
              alt={article.title as string}
              className={styles.ArticleDetailImage}
              sizes="100vw"
              width={0}
              height={0}
              style={{ width: '100%', height: 'auto' }}
            />
          </div>

          <div className={styles.ArticleDetailHeaderInnerRight}>
            <div className={styles.ArticleDetailHeaderInnerRightTitle}>
              <h1 className="PageTitle"> {article.title}</h1>
            </div>
            <div className={styles.ArticleDetailHeaderInnerRightCategory}>
              {categories}
            </div>
            <div className={styles.ArticleDetailHeaderInnerRightAuthor}>
              <div className={styles.ArticleDetailHeaderInnerRightAuthorImage}>
                <Image
                  src={authorImage}
                  alt="Aung Kyaw Nyunt" className={styles.AuthorImage}
                  width={0}
                  height={0}
                  sizes='100vw'
                  style={{ width: '100%', height: 'auto' }}
                />
              </div>
              <div className={styles.ArticleDetailHeaderInnerRightAuthorDetail}>
                <label>Author : Aung Kyaw Nyunt</label>
                <label>Created At : {article.createdAt}</label>
              </div>
            </div>
          </div>

        </div>
      </div>
      {/* End Header */}
      <div className="bodyAdvertisement">

      </div>
      {/* <div>
        <HorizonalAdsense />
      </div> */}
      {/* Start Body */}
      <div className={styles.ArticleDetailBody}>
        <div className={styles.ArticleDetailBodyInner}>
          <div className={styles.ArticleDetailBodyInnerLeft}>

            <div className={styles.ArticleIntro}
              dangerouslySetInnerHTML={{
                __html: article.intro
              }}
            >

            </div>
            <div className={styles.ArticleDescription}
              dangerouslySetInnerHTML={{
                __html: article.description
              }}>

            </div>

            <div className={styles.ArticleDetailContent}>
              {articleDetailsElement}
            </div>
          </div>

          <div className={styles.ArticleDetailBodyInnerRight}>
            <iframe
              src="//rcm-na.amazon-adsystem.com/e/cm?o=1&p=12&l=ur1&category=amazondevices&banner=0058897P3X0G4JA14R82&f=ifr&linkID=e6d5033b5a007baf89a7e2158a6e58ac&t=wwwaungkyawny-20&tracking_id=wwwaungkyawny-20"
              width="300" height="250"
              // scrolling="no"
              // border="0"
              // marginWidth="0"
              style={{ border: "none", marginTop: 15 }} frameBorder="0"></iframe>
            <h3 className={styles.hCaption}>Here is you may also like.</h3>

            {relatedArticles}
            <iframe
              src="//rcm-na.amazon-adsystem.com/e/cm?o=1&p=12&l=ur1&category=electronics&banner=1RJ5QAT5B55ECPXSXB82&f=ifr&linkID=a90725f312d07c8946205f9a77b22fe2&t=wwwaungkyawny-20&tracking_id=wwwaungkyawny-20"
              width="300" height="250"
              // scrolling="no"
              // border={0}
              // marginWidth="0"
              style={{ border: "none" }}
            // frameBorder="0"
            >

            </iframe>

          </div>
        </div>
      </div>
      {/* End Body */}

    </MainLayout>
  )
}

export default Article
