import { useRef, useEffect } from 'react'
import styles from './previewContainer.module.css';

import { TArticleDetail, TFileInfo } from '@/types'

function SubElements({ ...props }) {
  const { controller, articleDetail, index, isLastIndex } = props;


  return <div key={'subPreviewDetail' + index} className={styles.detailContainer}>
    haha
  </div>
}

export default function PreviewContainer({ ...props }) {
  const { controller } = props;
  const { articleDetails } = controller;

  const articleDetailElement =
    articleDetails.map((articleDetail: TArticleDetail, index: number) => {
      return <SubElements key={'subElm' + index} controller={controller} isLastIndex={index + 1 === articleDetails.length} articleDetail={articleDetail} index={index} ></SubElements>
    })

  return <>
    <div className={styles.mainContainer}>
      <div className={styles.infoContainer}></div>
      {articleDetailElement}
    </div>
  </>
}
