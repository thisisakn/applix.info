
import React, { useEffect, useState } from "react";
import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

import Image from 'next/image'
// import Swal from 'sweetalert2';

// import { getData, deleteData } from '@/utility/ajax.function';
import { dateFormat } from '@/utility/dateformat.function';
// // begin custom
import MainLayout from '@/layouts/mainLayout';

import SearchBox from '@/components/searchbox/search.component';
import OrderByBox from '@/components/orderbybox/orderbybox.component';
import Pagination from '@/components/pagination/paginate.component';
import Btn from '@/components/buttons/btn.component';

import styles from '@/styles/page.list.module.css';

const _orderBy = [
  { "value": 1, "name": "Article ID" },
  { "value": 2, "name": "Article Title" }
];

// import ListController from '@/controllers/articles/list.controller';

export default function ArticleListContainer({ ...props }) {
  const { header, showLoadingBox, serverSideResult, controller } = props;
  const { data, paginate } = serverSideResult;
  type TArticle = {
    _id: string,
    title: string,
    image: string,
    created_at: string,
    updated_at: string,
  }
  const articleRow = data.map((x: TArticle, i: number) => {
    return (
      <tr key={"keytr" + i}>
        <td style={{ width: "7%" }}>{x._id}</td>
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
              clickEvent={() => {
                document.location = `/articles/${x._id}`;
              }}
            />
          </div>
          <div>
            <Btn
              caption="Delete"
              btnType="btn-danger"
              icon="times-circle"
            // clickEvent={(e) => onDeleteClick(e, x.id)}
            />
          </div>
        </td>
      </tr>
    );
  });
  return (
    <MainLayout
      head={header}
      showLoadingBox={showLoadingBox}
    >
      <div className={styles.mainContainer}>
        <div className={styles.mainContainerHead}>
          <div className={styles.mainContainerHeadLeft}>

            {/* <OrderByBox
              orderby={
                _orderBy
              }
              onOrderByChange={(e) => { setOrderBy(e.target.value) }}
              onOrderTypeChange={(e) => { setOrderType(e.target.value) }}
            /> */}

            <SearchBox

              onChange={controller.onSearchChange}

              onSearchClick={controller.onSearchClick}
              searchWord={controller.searchWord || ""}
            />

          </div>
          <div className={styles.mainContainerHeadRight}>
            <Btn
              caption="New"
              btnType="btn-primary"
              icon="plus-circle"
              clickEvent={() => {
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
            page_at={paginate?.page_at || 1}
            clickEvent={controller.onPaginateClick}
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
  );
}