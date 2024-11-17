import Link from 'next/link'
import Image from 'next/image'

import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

import MainLayout from 'app/components/layouts/MainLayout'
import Header from 'app/components/header';
import Article from 'app/components/items/Tutorial';
import Pagination from 'app/components/pagination/pagination';

import styles from 'app/styles/Home.module.css';

import { TApiResponse, ITutorial } from 'app/types';
import { RestApi } from 'app/utility/RestApi';
// import HorizonalAdsense from 'app/components/googleAdsense/HorizonalAdsense'

interface IServerSideProps {
  query: {
    pageAt?: number,
    searchWord?: string
  }

}
interface IProps {
  query: {
    searchWord: string
    pageAt: number
  },
  serverSideData: {
    data: ITutorial[]
    paginate: {
      total: number,
      pageAt: number,
      totalPages: number
    }
  }
}

export async function getServerSideProps(props: IServerSideProps) {
  // Fetch data from external API
  const { pageAt, searchWord } = props.query;
  const parameters = {
    pageAt: (pageAt || 1) as number,
    orderBy: 1,
    orderType: 'desc',
    searchWord: searchWord,
    limit: 6
  }
  const result = await RestApi.post('api/v1/www/articles/list', parameters) as TApiResponse<ITutorial>
  const { data: serverSideData } = result;
  return { props: { serverSideData, query: props.query } }
}

function Home({ serverSideData }: IProps) {
  const { data, paginate } = serverSideData;

  const ElementList = data.map((element, index) => <Article item={element} key={"listSmallItem" + index} />);

  return (
    <MainLayout title=""
      head={< Header title="Aung Kyaw Nyunt" />}
    >
      {/* Start Banner */}
      <div className={styles.mainContainer} >
        <div className={styles.bannerContainer}>
          {/* Start Banner LEFT */}
          <div className={styles.bannerContainerLeft} >
            <div className={styles.bannerDivInfo}>
              <div className={styles.bannerRowLeft}>
              </div>
              <div className={styles.bannerRowRight} >
                <div className={styles.divGreeting}>
                  Hello There! < br />
                  I&#39;m Aung Kyaw Nyunt (Kevin).
                </div>
              </div>
            </div>
            <div className={styles.bannerDivInfo} >
              <div className={styles.bannerRowLeft}>
              </div>
              <div className={styles.bannerRowRight} >
                <div className={styles.bannerPosition}>
                  Software Engineer, DevOps Engineer, <br />
                  Cloud Solution Architect.< br /> <br />
                </div>
              </div>
            </div>

            {/* Start Banner Address */}
            <div className={styles.bannerDivAddress}>
              <div className={styles.bannerRowIcon}>
                <i className="fas fa-mobile-alt" />
              </div>
              <div className={styles.bannerAddressDetail} >
                +66 660609210
              </div>
            </div>

            <div className={styles.bannerDivAddress} >
              <div className={styles.bannerRowIcon}>
                <i className="fas fa-mail-bulk" />
              </div>
              <div className={styles.bannerAddressDetail} >
                {publicRuntimeConfig.NEXT_PUBLIC_Email}
              </div>
            </div>

            <div className={styles.bannerDivAddress} >
              <div className={styles.bannerRowIcon}>
                <i className="fas fa-map-marker-alt" />
              </div>
              <div className={styles.bannerAddressDetail} >
                Bangkok, Thailand
              </div>
            </div>

            <div className={styles.bannerDivAddress} >
              <div className={styles.bannerRowIcon}>
                <i className="fas fa-dice-d20" />
              </div>
              <div className={styles.bannerAddressDetail} >
                https://www.applix.info<br />
              </div>
            </div>
            {/* END Banner Address */}

            <div className={styles.bannerDivButtons}>
              <div className={styles.bannerRowLeft}>

              </div>
              <div className={styles.bannerAddressDetail} >

                <Link href="mailto:aungkyawnyunt2004@gmail.com" className={styles.btnHireMe}>
                  Contact Me
                </Link>
                <br /><br />
              </div>
            </div>


            {/* <div className={styles.bannerDivAddress} >
              <div className={styles.bannerRowIcon}>

              </div>
              <div className={styles.bannerAddressDetail} >
                {"My commitment is to deliver high-quality work with integrity, regardless of the project's size."}
              </div>
            </div> */}

          </div>

          {/* END Banner RIGHT */}
          <div className={styles.bannerContainerRight}>
            <Image
              src="/media/akn.png"
              className={styles.imgAkn}
              alt="logo"
              width={0}
              height={0}
              sizes="100vw"
              style={{ width: 'auto', height: '100%' }}
            />
          </div>
        </div>
      </div>
      {/* END Banner */}
      <div className="bodyAdvertisement" >

      </div>
      {/* Start AboutMe */}
      <div className={styles.bannerAboutMeContainer}>
        <div className={styles.bannerAboutMeInnerContainer}>

          <div className={styles.AboutMeTitle}>
            About Me
          </div>
          <div className={styles.AboutMeDetail} >
            I am Software Engineer from Myanmar with the 16 years of intensive work experience in IT Fields and who has always been interested in the new technologies.< br /> Strong expertise in migrating applications, optimizing legacy systems, and implementing modern technologies.< br /> <br />
            Proficient in a range of programming languages and frameworks, with a proven ability to deliver projects on time and diverse tech stack and committed to best practices in CI / CD and technical documentation.< br />

            I can deliver high quality work for either small nor huge.< br /> <br />
            I would be glad to offer you my creative services for: <br />
            ~Backend Engineer(NodeJs, PHP, Python) < br />
            ~Frontend Engineer. (ReactJs, NextJs) < br />
            ~Mobile Application Developer(ReactNative) < br />
            ~Cloud Solution Architect(AWS)
          </div>

          <div className={styles.AboutMeTitle} >
            My Mission Statement
          </div>
          <div className={styles.StatementDetail} >
            <ul className={styles.StatementUL}>
              <li>Provide Schedule and Delivery On Time.</li>
              < li > {'Provide Impact Analytics (To provide "Pros and Cons")'} </li>
              < li > {'Provide Option(example: I will provide two examples and give you the suggestions as well as "Pros and Cons", so you will have the right choice.)'} </li>
              < li > Provide Documentation. (PDF format from me or you provide me confluence or something ...) </li>
              < li > I would provide future support for free. (depend on projects) </li>
            </ul>
          </div>

        </div>
      </div>
      {/* END AboutMe */}

      {/* Start Latest  */}
      <div className={styles.divMainLatest} >
        <div className={styles.divInnerLatest}>
          <div className={styles.divTitleLatest}>
            My Tutorials
          </div>
          {/* <HorizonalAdsense currentPath="testAdsense" /> */}
          <div className={styles.divListContainer} >
            {ElementList}
          </div>
          <div className={styles.divPaginationContainer}>
            <Pagination
              paginate={paginate}
              root={`/tutorial/page`}
              clickEvent={(e: React.MouseEvent<HTMLElement>, i: number) => {
                e.preventDefault();
                document.location = `tutorial/page/${i}`
              }}
            />
          </div>
        </div>
      </div>
      {/* END Latest */}
      <div className="bodyAdvertisement" >

      </div>
      {/* Start Latest  */}
      <div className={styles.divMainLatest}>
        <div className={styles.divInnerLatest}>
          <div className={styles.divTitleLatest}>

          </div>
        </div>
      </div>
      {/* END Latest */}

    </MainLayout >
  )
}

export default Home
