import React, { useEffect, useState } from "react";

import Head from 'next/head';


import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

import styles from 'AdminDashboard/styles/layout.dashboard';

import NavContainer  from 'AdminDashboard/components/navigator/nav.container';
import LoadingBox from 'AdminDashboard/components/loading';


export default function DashboardLayout({ children, ...props }) {

    const [showLoadingBox,setShowLoadingBox] = useState(false);
    const {head} = props;
    
   // console.log(head.activeLink)
    const navigations = {
        "General":[
            {"icon":"crown","name":"Shop","link":"shop"},
            {"icon":"tags","name":"Items","link":"item"},
            {"icon":"search-dollar","name":"Search Word","link":"search-word"},
            {"icon":"shopping-cart","name":"Orders","link":"order"},
            {"icon":"bell","name":"Notifications","link":"order"},
        ],
        "People":[
            {"icon":"user-shield","name":"Admin","link":"admin"},
            {"icon":"user-tag","name":"Merchants","link":"merchant"},
            {"icon":"user-tie","name":"Users","link":"user"}
        ],
        "Role & Permission":[
            {"icon":"user-shield","name":"Admin Role","link":"admin-role"},
            {"icon":"user-tag","name":"Merchants Role","link":"merchant-role"},
            {"icon":"user-tie","name":"Users Role","link":"user-role"}
        ],
        "SetUp":[
            {"icon":"suitcase","name":"Brands","link":"brand"},
            {"icon":"shapes","name":"Units","link":"unit"},
            {"icon":"sitemap","name":"Categories","link":"category"},
            {"icon":"project-diagram","name":"Category Group","link":"category-group    "},
            {"icon":"dollar-sign","name":"Currencies","link":"currency"},
        ],
        "Location":[
            {"icon":"flag-checkered","name":"Country","link":"country"},
            {"icon":"building","name":"State/Division","link":"state-division"},
            {"icon":"map-signs","name":"Township","link":"township"}
        ],
        "Articles":[
          {"icon":"suitcase","name":"Article","link":"article"},
          {"icon":"shapes","name":"Images","link":"images"}
      ],
    };

    useEffect(()=>{
        setShowLoadingBox(props.showLoadingBox);
    },[
        props.showLoadingBox
    ]);
    const NavigationToggle = (e) =>{
        alert('haha');
    }
    let NavigationList = [];
    for (var key in navigations) {
        // console.log(props.activeLinks)
        // console.log((navigations[key].find(element=>element.link==head.activeLink)?true:false))
        NavigationList.push(
            <NavContainer key={key+"navcontainer"} activeLink={
                (navigations[key].find(element=>element.link==head.activeLink)?true:false)
            } 
            title={key} items={navigations[key]} />
        );
    }
    return (
        <>
            <Head>
                <meta name="language" content="English" />
                <meta httpEquiv="content-language" content="en" />
                <title>{head.title||"Admin Dashboard"}</title>
                <base href={publicRuntimeConfig.NEXT_PUBLIC_AppDomain} />
                <meta name="description" content={head.description||"This is Admin Dashboard"} />

                <link
                    rel="stylesheet"
                    href="https://use.fontawesome.com/releases/v5.13.1/css/all.css"
                    integrity="sha384-xxzQGERXS00kBmZW/6qxqJPyxW3UR0BPsL4c8ILaIWXva5kFi7TxkIIaMiKtqV1Q"
                    crossOrigin="anonymous"
                />
                
            </Head>
            <div>
                {props.dialogBox}
                <LoadingBox 
                    showLoadingBox={showLoadingBox}
                />
                <div className={styles.mainBody}>
                    <div className={styles.header}>
                        <div className={styles.logoContainer}>
                            <span>Ocean</span><span style={{color:"var(--white)"}}>Marts</span>
                        </div>
                        <div className={styles.headerContainer}>
                            <div className={styles.headerContainerLeft}>
                                <span style={{marginLeft:0}}>
                                    <i className={`fas fa-align-justify ${styles.iHover}`} onClick={(e)=> NavigationToggle(e)} />
                                </span>
                                <span>
                                    {head.pageName}
                                </span>
                           </div>  
                           <div className={styles.headerContainerRight}>
                                
                                    <i className={'fas fa-bell'} style={{fontSize:25,marginBottom:10}} onClick={(e)=> NavigationToggle(e)} />
                                    <i className={'fas fa-power-off'} style={{fontSize:25,marginBottom:10,color:"red"}} onClick={(e)=> NavigationToggle(e)} />
                                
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