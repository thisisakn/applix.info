
import React, { useEffect, useRef } from "react"

import Script from 'next/script'
import Link from 'next/link'
import Image from 'next/image'

import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

import styles from './../../styles/MainLayout.module.css'
//import styles from '../styles/MainLayout.module.css'



import Header from '../header';

import ExternalAd from '../ExternalAd';
//import SquareAdsense from '../googleAdsense/SquareAdsense';
import HorizonalAdsense from '../googleAdsense/HorizonalAdsense';

let APP_DOMAIN = publicRuntimeConfig.NEXT_PUBLIC_AppDomain;

interface IProps {
  head: string;

}

interface IMainLayout {
  children: React.ReactNode;
  head: React.ReactNode;
  title: string;
}

export default function MainLayout({ children, ...props }: IMainLayout) {


  // useEffect(() => {
  //     var ads = document.getElementsByClassName("adsbygoogle").length;
  //     for (var i = 0; i < ads; i++) {
  //       try {
  //         (adsbygoogle = window.adsbygoogle || []).push({});
  //       } catch (e) { }
  //     }
  // }, []);

  return (
    <>
      {
        props.head ?
          props.head :
          <Header title={props.title} />
      }
      {/* Begin Body */}
      <div className={styles.mainViewPort}>





        {/* Start Header */}
        <div className={styles.mainHeaderContainer}>


          { /*START Square Google Adsense */}

          { /*END Square Google Adsense */}
          { /*START Global site tag (gtag.js) - Google Analytics*/}
          <Script
            src={"https://www.googletagmanager.com/gtag/js?id=" + publicRuntimeConfig.NEXT_PUBLIC_GA_MEASUREMENT_ID}
            strategy="beforeInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', '${publicRuntimeConfig.NEXT_PUBLIC_GA_MEASUREMENT_ID}');
        `}
          </Script>
          { /* END Global site tag (gtag.js) - Google Analytics*/}

          {/* Start Small Menu */}
          <div className={styles.menuSmallContainer}>
            <div className={styles.menuInnerContainer}>
              <div className={styles.menuInnerContainerSmallLeft}>
                <Link href="https://github.com/helloakn">
                  GitHub
                </Link>
                <Link href="https://www.upwork.com/freelancers/~014bcfc74386c7a188">
                  UpWork
                </Link>
                <Link href="https://www.linkedin.com/in/aung-kyaw-nyunt-02755313a">
                  Linkedin
                </Link>
              </div>
              <div className={styles.menuInnerContainerSmallRight}>

              </div>
            </div>
          </div>
          {/* END Small Menu */}

          {/* Start Big Menu */}
          <nav className={styles.menuBigContainer}>
            <div className={styles.menuInnerContainer}>
              <div className={styles.menuInnerContainerBigLeft}>
                <Link href="/" className={styles.MenuLogoLink}>

                  <img src="media/logo.svg" height="70%" />
                  <label>applix.info</label>
                </Link>
              </div>
              <div className={styles.menuInnerContainerBigRight}>
                <Link href={APP_DOMAIN}>
                  Home
                </Link>
                <Link href="/category/aws">
                  AWS
                </Link>
                <Link href="/category/devops">
                  DevOps
                </Link>
                <Link href="/category/programming">
                  Programming
                </Link>

              </div>
            </div>
          </nav>

          {/* End Big Menu */}

          <div className={styles.menuLine}>
          </div>
        </div>

        {/* END Header */}



        {/* START Content */}
        <div className={styles.mainBodyContainer}>

          <div className={styles.bodyInnerContainer}>
            {children}
          </div>
          <div className={styles.AdsContainer}>

          </div>
        </div>

        {/* END Content */}

        {/* <HorizonalAdsense /> */}


        {/* Start Footer */}
        <div className={styles.mainFooterContainer}>

          <div className={styles.mainFooterInnerContainer}>

            <div className={styles.footerColumn}>

              <Link href="https://www.applix.info">
                https://www.applix.info
              </Link> <br />
              &#169; All right Reserved. Inspired Codes...

            </div>

            <div className={styles.footerColumn}>
              <div className={styles.footerCaption}>Channel</div>
              <div className={styles.footerParagraph}>
                <div className={styles.footerRow}>
                  <Link href="https://www.youtube.com/@applixinfo">
                    Youtube
                  </Link>
                </div>
                <div className={styles.footerRow}>
                  <Link href="https://github.com/helloakn">
                    GitHub
                  </Link>
                </div>
              </div>
            </div>

            <div className={styles.footerColumn}>
              <div className={styles.footerCaption}>Get In Touch</div>
              <div className={styles.footerParagraph}>
                <div className={styles.footerRow}>
                  <i className="fas fa-mobile-alt"></i>
                  <label className={styles.footerLabel}>+66 660609210</label>
                </div>
                <div className={styles.footerRow}>
                  <i className="fas fa-mail-bulk"></i>
                  <label className={styles.footerLabel}>aungkyawnyunt2004@gmail.com</label>
                </div>
                <div className={styles.footerRow}>
                  <i className="fas fa-dice-d20"></i>
                  <label className={styles.footerLabel}>


                    <Link href="https://www.linkedin.com/in/aung-kyaw-nyunt-02755313a">
                      Linkedin
                    </Link>
                  </label>
                </div>
              </div>
            </div>

            <div className={styles.footerColumn}>
              <div className={styles.footerCaption}>Rule and Policy</div>
              <div className={styles.footerParagraph}>
                <div className={styles.footerRow}>
                  <Link href="/privacy-policy">
                    Privacy Policy
                  </Link>
                </div>
                <div className={styles.footerRow}>
                  &nbsp;
                </div>
                <div className={styles.footerRow}>
                  &nbsp;
                </div>
              </div>
            </div>

          </div>
        </div>
        {/* END Footer */}



      </div >
      {/* Begin Body */}

    </>
  )
}
