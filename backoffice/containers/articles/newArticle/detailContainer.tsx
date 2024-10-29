// import { useRef, useEffect } from 'react'
import styles from '@/styles/page.new.module.css';

import Btn from '@/components/buttons/btn.component';

function SubElements({ ...props }) {
  const { controller, articleDetail } = props;

  return <div className={styles.detailContainer}>

    <div className={styles.col100}>
      <label>Type</label><br />
      <select className='formControl textbox'>
        <option value="image">Image</option>
        <option value="code">code</option>
        <option value="single code">single code</option>
        <option value="text">text</option>
      </select>
    </div>
    <div className={styles.col100}>
      <label>Title</label><br />
      <input
        type="text"
        value={articleDetail.title}
        placeholder="Title"
        className={'formControl textbox'}
        name="category_name"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          controller.setLink(e.target.value)
        }}
      />
    </div>
    <div className={styles.col100}>
      <label>Index</label><br />
      <input
        type="text"
        value={controller.link}
        placeholder="Title"
        className={'formControl textbox'}
        name="category_name"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          controller.setLink(e.target.value)
        }}
      />
    </div>

    <div className={styles.col100}>
      <label>Before Description</label><br />
      <textarea
        type="text"
        value={controller.link}
        placeholder="Before Description"
        className={'formControl textbox'}
        name="category_name"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          controller.setLink(e.target.value)
        }}
      />
    </div>


    <div className={styles.col100}>
      <label>Value</label><br />
      <input
        type="text"
        value={controller.link}
        placeholder="Value"
        className={'formControl textbox'}
        name="category_name"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          controller.setLink(e.target.value)
        }}
      />
    </div>




    <div className={styles.col100}>
      <label>After Description</label><br />
      <textarea
        type="text"
        value={controller.link}
        placeholder="After Description"
        className={'formControl textbox'}
        name="category_name"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          controller.setLink(e.target.value)
        }}
      />
    </div>


  </div>
}

type TArticleDetail = {
  id?: number,
  article_id?: number,
  type?: number,
  asc_index?: number,
  title?: string,
  value?: string,
  before_description?: string,
  after_description?: string,
  created_at?: string,
  updated_at?: string,
  deleted_at?: string,

};

export default function DetailContainer({ ...props }) {
  // let elRefs = useRef([]);

  // useEffect(() => {
  //   const size = elRefs.current.length;
  //   elRefs.current[size - 1].focus();
  // });

  const { controller } = props;
  const { articleDetails } = controller;

  if (articleDetails.length == 0) {
    const details = [...articleDetails, {
      type: 'code',
      asc_index: articleDetails.length,
      title: 'tittlleee',
      value: 'value',
      before_description: 'string',
      after_description: 'string',
    }]
    controller.setArticleDetails(details)
  }

  const articleDetailElement = articleDetails.map((articleDetail: TArticleDetail) => {
    return <SubElements key={articleDetail.id} controller={controller} articleDetail={articleDetails} ></SubElements>
  })
  return <div className={styles.articleDetailMainContainer}>
    <div className={styles.articleDetailListContainer}>
      {articleDetailElement}

    </div>
    <div className={styles.articleDetailListFooter}>

      <Btn
        caption="Add More Article Detail"
        btnType="btn-primary"
        icon="plus"
        clickEvent={controller.addArticleDetail}
      />
    </div>
  </div>
}
