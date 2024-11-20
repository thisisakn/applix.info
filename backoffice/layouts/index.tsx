import React, { ReactNode, useEffect, useState } from "react";
import Head from 'next/head';
import styles from "@/styles/layouts/MainLayout.module.css";

import NavContainer from '@/components/navigator/nav.container.component';
import LoadingBox from '@/components/loading.component';

interface Props {
  children?: ReactNode
  head: {
    title: string
    description: string
    activeLink: string
    pageName: string
  },
  showLoadingBox: boolean
  dialogBox?: ReactNode

  // any props that come into the component
}

import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

export default function MainLayout({ children, ...props }: Props) {

  // useEffect(() => {},[])
  const [showLoadingBox, setShowLoadingBox] = useState(false);
  const { head } = props;

  // console.log(head.activeLink)
  type TNavigationKey = "General" | "People" | "Role & Permission" | "SetUp" | "Location" | "Tutorials & Articles";
  const Navigation = {
    "General": [
      { "icon": "crown", "name": "Shop", "link": "shop" },
      { "icon": "tags", "name": "Items", "link": "item" },
      { "icon": "search-dollar", "name": "Search Word", "link": "search-word" },
      { "icon": "shopping-cart", "name": "Orders", "link": "order" },
      { "icon": "bell", "name": "Notifications", "link": "order" },
    ],
    "People": [
      { "icon": "user-shield", "name": "Admin", "link": "admin" },
      { "icon": "user-tag", "name": "Merchants", "link": "merchant" },
      { "icon": "user-tie", "name": "Users", "link": "user" },
      { "icon": "user-tie", "name": "Authors", "link": "author" }
    ],
    "Role & Permission": [
      { "icon": "user-shield", "name": "Admin Role", "link": "admin-role" },
      { "icon": "user-tag", "name": "Merchants Role", "link": "merchant-role" },
      { "icon": "user-tie", "name": "Users Role", "link": "user-role" }
    ],
    "SetUp": [
      { "icon": "suitcase", "name": "Brands", "link": "brand" },
      { "icon": "shapes", "name": "Units", "link": "unit" },
      { "icon": "sitemap", "name": "Categories", "link": "category" },
      { "icon": "project-diagram", "name": "Category Group", "link": "category-group    " },
      { "icon": "dollar-sign", "name": "Currencies", "link": "currency" },
    ],
    "Location": [
      { "icon": "flag-checkered", "name": "Country", "link": "country" },
      { "icon": "building", "name": "State/Division", "link": "state-division" },
      { "icon": "map-signs", "name": "Township", "link": "township" }
    ],
    "Tutorials & Articles": [
      { "icon": "suitcase", "name": "Article", "link": "articles" },
      { "icon": "shapes", "name": "Tutorial", "link": "tutorials" }
    ],
  };

  useEffect(() => {
    setShowLoadingBox(props.showLoadingBox);
  }, [
    props.showLoadingBox
  ]);

  const NavigationToggle = () => {
    document.cookie = `token=; path=/; max-age=0;`;
    document.location = '/login';
  }

  const NavigationList = Object.keys(Navigation).map((key) => {
    return <NavContainer
      key={key + "navContainer"}
      activeNavGroup={
        (Navigation[key as TNavigationKey].find(element => element.link == head.activeLink) ? true : false)
      }
      activeLink={head.activeLink}
      title={key}
      items={Navigation[key as TNavigationKey]}
    />
  })
  return (
    <>
      <Head>
        <meta name="language" content="English" />
        <meta httpEquiv="content-language" content="en" />
        <title>{head.title || "Admin Dashboard"}</title>
        <base href={publicRuntimeConfig.NEXT_PUBLIC_AppDomain} />
        <meta name="description" content={head.description || "This is Admin Dashboard"} />
      </Head>
      <div>
        {props.dialogBox}
        <LoadingBox
          showLoadingBox={showLoadingBox}
        />
        <div className={styles.mainBody}>
          <div className={styles.header}>
            <div className={styles.logoContainer}>
              <span>Back</span><span style={{ color: "var(--white)" }}>Office</span>
            </div>
            <div className={styles.headerContainer}>
              <div className={styles.headerContainerLeft}>
                <span style={{ marginLeft: 0 }}>
                  <i className={`fas fa-align-justify ${styles.iHover}`} onClick={() => NavigationToggle()} />
                </span>
                <span>
                  {head.pageName}
                </span>
              </div>
              <div className={styles.headerContainerRight}>

                <i className={'fas fa-bell'} style={{ fontSize: 25, marginBottom: 10 }} onClick={() => NavigationToggle()} />
                <i className={'fas fa-power-off'} style={{ fontSize: 25, marginBottom: 10, color: "red" }} onClick={() => NavigationToggle()} />

              </div>
            </div>
          </div>
          <div className={styles.mainContainer}>
            <div className={styles.mainNav}>
              {NavigationList}
            </div>
            <div className={styles.mainContent}>
              {children}
            </div>
          </div>
        </div>

      </div>
    </>
  )
}