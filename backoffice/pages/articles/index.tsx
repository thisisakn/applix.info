import Image from 'next/image'
import React, { useEffect, useState } from "react";
import getConfig from 'next/config';
// const { publicRuntimeConfig } = getConfig();


// start
import ArticleListContainer from '@/containers/articles/listArticle.container';
// end

// end custom

interface IProps {
  query: any
}
import { RestApi } from '@/utility/restApi';

export async function getServerSideProps(context: IProps) {
  const query = context.query;
  const parameters = {
    page_at: 1,
    orderBy: 1,
    orderType: 'desc',
    search: '',
  }
  const serverSideResult = await RestApi.post('api/v1/dashboard/article/list', parameters) //getData(_parameters, 'api/v1/dashboard/article/list');
  console.log('serverSideResult', serverSideResult)
  return { props: { query, serverSideResult } }

}
interface IArticleList {
  query: unknown,
  serverSideResult: unknown
}

export default function ArticleList({ query, serverSideResult }: IArticleList) {
  const header = {
    title: "Article List",
    description: "this is description",
    pageName: "Article : List",
    activeLink: "article"
  };

  const [_showLoadingBox, setShowLoadingBox] = useState(false);
  const [data, setData] = useState(null);
  const [__searchWord, setSearchWord] = useState("");
  const [__orderBy, setOrderBy] = useState(1);
  const [__orderType, setOrderType] = useState("desc");
  const [__pageAt, setPageAt] = useState(1);

  const controller = {
    get searchWord() { return __searchWord; },
    set searchWord(value) { setSearchWord(value) },

    get showLoadingBox() { return _showLoadingBox },
    set showLoadingBox(value) { setShowLoadingBox(value) },


    onSearchChange: (e) => {
      setSearchWord(e.target.value);
    },
    onSearchClick: (e) => {
      alert('hi')
    },
    onPaginateClick: (e) => {
      e.preventDefault();

      // setPageAt(i);
      // let _parameters = {
      //   page_at: 1,
      //   orderBy: __orderBy,
      //   orderType: __orderType,
      //   search: __searchWord
      // };


      // // let data = await getData(_parameters, _serviceName);
      // // setData(data)
    }
  };

  return (
    <ArticleListContainer
      header={header}
      serverSideResult={serverSideResult}
      controller={controller}
    ></ArticleListContainer>
  )
}