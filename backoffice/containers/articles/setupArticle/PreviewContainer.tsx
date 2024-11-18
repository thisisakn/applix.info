import Image from 'next/image'
import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

const IMAGE_Domain = publicRuntimeConfig.NEXT_PUBLIC_ImageDomain;

import styles from './previewContainer.module.css';

import { TArticleDetail, TFileInfo } from '@/types'

function SubElements({ ...props }) {
  const { controller, articleDetail, index } = props;
  let valueElement = <></>
  if (articleDetail.type === 'image') {
    valueElement = <Image src={IMAGE_Domain + articleDetail.value}
      alt={controller.title}
      height={0}
      width={0}
      sizes="100vw"
      style={{ width: '100%', height: 'auto' }}
    />
  }
  else if (articleDetail.type === 'text') {
    // const formattedCode = articleDetail.value.replace(/\n/g, '<br>');
    valueElement = <div dangerouslySetInnerHTML={{
      __html: articleDetail.value
    }}
      className={styles.textBlock}
    >
    </div>
  }
  else {
    const formattedCode = (articleDetail.value || '').replace(/\n/g, '<br>');
    valueElement = <div dangerouslySetInnerHTML={{
      __html: formattedCode
    }}
      className={articleDetail.type === 'command' ? styles.commandBlock : styles.codeBlock}
    >
    </div>
  }

  return <div key={'subPreviewDetail' + index} className={styles.detailContainer}>
    <div className={styles.articleDetailTitle}>{articleDetail.title}</div>

    <div>{articleDetail.before_description}</div>
    {valueElement}
    <div>{articleDetail.after_description}</div>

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
      <div className={styles.infoContainer}>
        <div className={styles.infoContainerLeft}>
          <div className={styles.articleTitle}>{controller.title}</div>
          <div>{controller.intro}</div>
          <div>{controller.description}</div>
        </div>
        <div className={styles.infoContainerRight}>
          <Image
            alt={controller.title}
            src={IMAGE_Domain + controller.articleImage}
            width={0}
            height={0}
            sizes="100vw"
            style={{ width: '100%', height: 'auto' }}
          />
        </div>
      </div>
      {articleDetailElement}
    </div>
  </>
}
