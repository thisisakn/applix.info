
import React, { useState } from "react";
import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

import { TApiResponse, TArticle } from '@/types';

import ArticleListContainer from '@/containers/articles/listArticles/listArticle.container';
import { RestApi } from '@/utility/restApi';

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
  }

}

// export async function getServerSideProps(context: IProps) {
export async function getServerSideProps(props: IServerSideProps) {
  const { pageAt, searchWord } = props.query;
  const parameters = {
    pageAt: (pageAt || 1) as number,
    orderBy: 1,
    orderType: 'desc',
    searchWord: searchWord,
  }
  const result = await RestApi.post('api/v1/dashboard/article/list', parameters) as TApiResponse<TArticle>
  const articleList = result.data;
  return { props: { articleList, query: props.query } }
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
  // const [__pageAt, setPageAt] = useState(1);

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
        document.location = `articles?pageAt=${i}&searchWord=${controller.searchWord}`
      }
    },



  };

  return (
    <ArticleListContainer
      header={header}
      articleList={articleList}
      controller={controller}
    ></ArticleListContainer>
  )
}