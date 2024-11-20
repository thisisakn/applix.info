
"use server";

import React, { useState } from "react";
// import * as cookies from 'cookie'

import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();
import { TApiResponse, TArticle } from '@/types';


import ArticleListContainer from '@/containers/articles/listArticles/listArticle.container';
import { RestApi } from '@/utility/RestApi';
interface IProps {
  query: {
    searchWord: string
    pageAt: number
  },
  articleList: TArticle[]
}

interface IServerSideProps {
  query: {
    pageAt?: number,
    searchWord?: string
  },
  req: any

}

export async function getServerSideProps(props: IServerSideProps) {
  // export const getServerSideProps: GetServerSideProps = async (context) => {
  const { req, query } = props;

  const token = req.cookies?.token;
  if (!token) {
    return {
      redirect: {
        destination: '/login',  // Where to redirect
        permanent: false,       // Temporary redirect (HTTP 302 by default)
      }
    };
  }

  // console.log('token', token)
  const { pageAt, searchWord } = query;
  const parameters = {
    pageAt: (pageAt || 1) as number,
    orderBy: 1,
    orderType: 'desc',
    searchWord: searchWord,
  }

  const result = await RestApi.post('api/v1/dashboard/article/list', parameters, token) as TApiResponse<TArticle>
  if (result.statusCode == 403) {
    return {
      redirect: {
        destination: '/login',
        permanent: false,  // Temporary redirect
      }
    }
  }
  const articleList = result.data;
  return { props: { articleList, query: query } }


}

export default function ArticleList({ articleList, query }: IProps) {
  const { searchWord } = query;
  const header = {
    title: "Article List",
    description: "this is description",
    pageName: "Article : List",
    activeLink: "articles"
  };

  const [_showLoadingBox, setShowLoadingBox] = useState(false);
  const [__searchWord, setSearchWord] = useState(searchWord);
  const [__orderBy, setOrderBy] = useState(1);
  const [__orderType, setOrderType] = useState("desc");

  // useEffect(() => {
  //   // code to run after render goes here
  //   setShowLoadingBox(false)
  // });
  const controller = {
    get imageDomain() { return publicRuntimeConfig.NEXT_PUBLIC_ImageDomain },

    get searchWord() { return __searchWord; },
    setSearchWord(value: string) { setSearchWord(value) },

    get showLoadingBox() { return _showLoadingBox },
    setShowLoadingBox(value: boolean) { setShowLoadingBox(value) },

    get getOrderBy() { return __orderBy },
    setOrderBy(value: number) { setOrderBy(value) },

    get getOrderType() { return __orderType },
    setOrderType(value: string) { setOrderType(value) },

    searchComponent: {
      onSearchChange: (e: { target: { value: React.SetStateAction<string>; }; }) => {
        setSearchWord(e.target.value);
      },

      onSearchClick: () => {
        document.location = `articles?pageAt=1&searchWord=${controller.searchWord}`
      },
      onPaginateClick: (e: React.MouseEvent<HTMLElement>, i: number) => {
        e.preventDefault();
        setShowLoadingBox(true);
        const url = `articles?pageAt=${i}${controller.searchWord ? "&searchWord=" + controller.searchWord : ""}`
        document.location = url
      }
    },



  };

  return (
    <ArticleListContainer
      header={header}
      articleList={articleList}
      controller={controller}
      showLoadingBox={_showLoadingBox}
    ></ArticleListContainer>
  )
}