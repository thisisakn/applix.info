import Image from 'next/image'
import React, { useEffect, useState } from "react";
import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

import Swal from 'sweetalert2';

import { getData, deleteData } from '@/utility/ajax.function';
import { dateFormat } from '@/utility/dateformat.function';
// begin custom
import MainLayout from '@/layouts/mainLayout';

import SearchBox from '@/components/searchbox/search.component';
import OrderByBox from '@/components/orderbybox/orderbybox.component';
import Pagination from '@/components/pagination/paginate.component';
import Btn from '@/components/buttons/btn.component';

import styles from '@/styles/page.list.module.css';

// end custom

interface IProps {
  query: any
}

export async function getServerSideProps(context: IProps) {
  const query = context.query;
  console.log('query=>', query)
  return { props: { query } }

}

export default function Article({ query }) {
  const _activeLink = "article";
  const _serviceName = "v1/dashboard/article/list";

  const _header = {
    "title": "Article List",
    "description": "this is description",
    "pageName": "Article : List",
    "activeLink": "article"
  };

  const _orderBy = [
    { "value": 1, "name": "Article ID" },
    { "value": 2, "name": "Article Title" }
  ];

  const [showLoadingBox, setShowLoadingBox] = useState(false);
  const [data, setData] = useState(null);
  const [__searchWord, setSearchWord] = useState("");
  const [__orderBy, setOrderBy] = useState(1);
  const [__orderType, setOrderType] = useState("desc");
  const [__pageAt, setPageAt] = useState(1);


  const onDeleteClick = async (e, i) => {
    e.preventDefault();

    Swal.fire({
      title: 'Are you sure?',
      icon: 'question',
      text: "You won't be able to revert this after deleted!",
      color: 'red',
      showDenyButton: true,
      confirmButtonText: 'Cancel',
      confirmButtonColor: '#8FACBB',
      denyButtonText: `Yes, Delete!`,
    }).then(async (result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isDenied) {
        let _parameters = {
          id: i,
          page_at: __pageAt,
          orderBy: __orderBy,
          orderType: __orderType,
          search: __searchWord
        };
        console.log(_parameters);
        let response = await deleteData(_parameters, _serviceName);
        let data = await getData(_parameters, _serviceName);
        setData(data)
      }
    })
  }
  const onPaginateClick = async (e, i) => {
    e.preventDefault();

    setPageAt(i);
    let _parameters = {
      page_at: i,
      orderBy: __orderBy,
      orderType: __orderType,
      search: __searchWord
    };


    let data = await getData(_parameters, _serviceName);
    setData(data)
  }

  const onSearchClick = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    setPageAt(1);
    let _parameters = {
      page_at: 1,
      orderBy: __orderBy,
      orderType: __orderType,
      search: __searchWord
    };

    let data = await getData(_parameters, _serviceName);
    setData(data)
  }

  useEffect(() => {
    async function fetchData() {
      let _parameters = {
        page_at: __pageAt,
        orderBy: 1,
        orderType: 'desc',
        search: '',
      }
      let data = await getData(_parameters, _serviceName);
      setData(data)
    }

    fetchData()
  }, [])


  //categoryList = data.data;
  if (!data) return (
    <MainLayout
      head={
        _header
      }
      showLoadingBox={showLoadingBox}
    >
      Loading...
    </MainLayout>
  );

  let paginate = data.paginate;
  console.log('data=>', data)
  console.log('paginate=>', paginate)
  let articleList = data.data;
  let articleRow = articleList.map((x, i) => {
    return (
      <tr key={"keytr" + i}>
        <td style={{ width: "7%" }}>{x.id}</td>
        <td style={{ width: "10%" }}>&nbsp;&nbsp;
          <Image
            // src={publicRuntimeConfig.NEXT_PUBLIC_ImageDomain + x.image + '-100' + x.file_extenstion}
            src={publicRuntimeConfig.NEXT_PUBLIC_ImageDomain + x.image}
            width={50}
            height={50}
            alt={x.title}
          /></td>
        <td style={{ width: "20%" }}>&nbsp;&nbsp;{x.title}</td>
        <td style={{ textAlign: 'center', width: 150 }}> 0</td>
        <td style={{ textAlign: 'center', width: '15%' }}> {dateFormat(x.created_at, "yyyy-MM-dd h:mm:tt")}</td>
        <td style={{ width: "15%" }}>&nbsp;&nbsp;{dateFormat(x.updated_at, "yyyy-MM-dd h:mm:tt")}</td>
        <td style={{ padding: 5, width: '10%' }}>


          <div style={{ marginBottom: 5 }}>
            <Btn
              caption="Detail"
              btnType="btn-secondary"
              icon="info-circle"
              clickEvent={(e) => {
                document.location = `/article/${x.id}`;
              }}
            />
          </div>
          <div>
            <Btn
              caption="Delete"
              btnType="btn-danger"
              icon="times-circle"
              clickEvent={(e) => onDeleteClick(e, x.id)}
            />
          </div>
        </td>
      </tr>
    );
  });

  return (
    <MainLayout
      head={_header}
      title={"article"}
      showLoadingBox={showLoadingBox}
    >
      <div className={styles.mainContainer}>
        <div className={styles.mainContainerHead}>
          <div className={styles.mainContainerHeadLeft}>

            <OrderByBox
              orderby={
                _orderBy
              }
              onOrderByChange={(e) => { setOrderBy(e.target.value) }}
              onOrderTypeChange={(e) => { setOrderType(e.target.value) }}
            />

            <SearchBox

              onChange={(e) => { setSearchWord(e.target.value) }}

              onSearchClick={onSearchClick}
              searchWord={__searchWord || ""}
            />

          </div>
          <div className={styles.mainContainerHeadRight}>
            <Btn
              caption="New"
              btnType="btn-primary"
              icon="plus-circle"
              clickEvent={(e) => {
                document.location = `/articles/new`;
              }}
            />
          </div>
        </div>
        <div className={styles.mainContainerBody}>
          <Pagination
            paginate={paginate}
            styles={styles}
            root={"/article/"}
            page_at={paginate.page_at}
            clickEvent={onPaginateClick}
          />

          <table className={styles.tblListing}>
            <thead>
              <tr>
                <th>#ID</th>
                <th>Image</th>
                <th>Title</th>
                <th>Category(ies)</th>
                <th>Created At</th>
                <th>Updated At</th>
                <th >Action </th>
              </tr>
            </thead>
            <tbody>
              {articleRow}
            </tbody>
          </table>

        </div>
      </div>
    </MainLayout>
  )
}