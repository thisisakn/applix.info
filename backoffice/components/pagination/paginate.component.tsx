import React, { ReactNode } from 'react'
import Link from 'next/link'

import styles from '@/styles/component.pagination.module.css';

type IProps = {
  paginate: {
    pageAt: number,
    totalPages: number,

  },
  root: string,
  clickEvent: (e: React.MouseEvent<HTMLElement>, i: number) => void
}
export default function Pagination({ ...props }: IProps) {
  const { paginate, root } = props;

  // const tmpHtml: ReactNode[] = [];
  const tmpHtml = [];

  const currentPage = paginate.pageAt;
  let startPage = 1;
  if (paginate.totalPages < 5) {
    startPage = 1;
  }
  else {
    if (currentPage > 2) {
      if (paginate.totalPages - currentPage < 2 && paginate.totalPages > 5) {
        startPage = (paginate.totalPages - 4);
      }
      else {
        startPage = currentPage - 2;
      }
    }
  }

  for (let i = startPage; i < startPage + 5; i++) {
    if (i <= paginate.totalPages) {
      const key = "tmpHtml" + i;
      tmpHtml.push(<Link
        key={key}
        className={`${styles.pageLink} ` + (paginate.pageAt == i ? styles.aActive : "")}
        href={`${root}/${i}`}
        onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
          props.clickEvent(e, i)
        }}
      >
        {i}
      </Link>);
    }
  }

  const tmpFirstHtml = [];
  if (paginate.pageAt > 1) {
    // tmpFirstHtml = `<a class="page-link " tag="1" href="${_root+"?page_at=1"}" >First</a>`;
    tmpFirstHtml.push(
      <a key={"atmpfirst"}
        className={styles.pageLink}
        onClick={(e) => props.clickEvent(e, 1)}
      > First </a>
    );
  }

  if (paginate.totalPages != paginate.pageAt) {
    tmpHtml.push(
      <a
        key={"atmpLastHtml"}
        className={styles.pageLink}
        onClick={(e) => props.clickEvent(e, paginate.totalPages)}
      > Last </a>
    );
  }


  const finalHtml = tmpFirstHtml.concat(tmpHtml);

  return (
    <>
      <div
        className={styles.InnerPagination}
      >
        {finalHtml}
      </div>
    </>
  );

}