
import React, { useState } from "react";
import { TApiResponse, TArticle } from '@/types';

import ArticleListContainer from '@/containers/articles/listArticles/listArticle.container';
import { RestApi } from '@/utility/restApi';

interface IProps {
  query?: unknown,
  articleList: TArticle[]
}

// export async function getServerSideProps(context: IProps) {
export async function getServerSideProps() {
  const parameters = {
    page_at: 1,
    orderBy: 1,
    orderType: 'desc',
    search: '',
  }
  const result = await RestApi.post('api/v1/dashboard/article/list', parameters) as TApiResponse<TArticle>
  const articleList = result.data;
  return { props: { articleList } }
}

export default function ArticleList({ articleList }: IProps) {
  const header = {
    title: "Article List",
    description: "this is description",
    pageName: "Article : List",
    activeLink: "articles"
  };

  const [_showLoadingBox, setShowLoadingBox] = useState(false);
  const [__searchWord, setSearchWord] = useState("");
  const [__orderBy, setOrderBy] = useState(1);
  const [__orderType, setOrderType] = useState("desc");
  // const [__pageAt, setPageAt] = useState(1);

  const controller = {
    get searchWord() { return __searchWord; },
    setSearchWord(value: string) { setSearchWord(value) },

    get showLoadingBox() { return _showLoadingBox },
    setShowLoadingBox(value: boolean) { setShowLoadingBox(value) },

    get getOrderBy() { return __orderBy },
    setOrderBy(value: number) { setOrderBy(value) },

    get getOrderType() { return __orderType },
    setOrderType(value: string) { setOrderType(value) },

    onSearchChange: (e: { target: { value: React.SetStateAction<string>; }; }) => {
      setSearchWord(e.target.value);
    },
    onSearchClick: () => {
      alert('hi')
    },
    onPaginateClick: (e: { preventDefault: () => void; }) => {
      e.preventDefault();
    }
  };

  return (
    <ArticleListContainer
      header={header}
      articleList={articleList}
      controller={controller}
    ></ArticleListContainer>
  )
}