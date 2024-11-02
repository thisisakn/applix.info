import { useRef, useEffect } from 'react'
import styles from './detailContainer.module.css';

import Btn from '@/components/buttons/btn.component';
import ImagePicker from '@/components/images/imagepicker.component';
type TFileInfo = {
  name: string,
  content: string
}

interface TArticleDetail {
  _id?: string,
  article_id?: string,
  type?: string,
  asc_index?: number,
  title?: string,
  value?: string,
  before_description?: string,
  after_description?: string,
  created_at?: string,
  updated_at?: string,
  deleted_at?: string,

};

function SubElements({ ...props }) {
  const { controller, articleDetail, index } = props;
  let elementValue = <>
    <label>Value</label><br />
    <input
      type="text"
      value={articleDetail.value}
      placeholder="Value"
      className={'formControl textbox'}
      name="category_name"
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
        controller.updateArticleDetail(index, 'value', e.target.value);
      }}
    /></>
  if (articleDetail.type === 'image') {
    elementValue = <ImagePicker
      callBack={(fileInfo: TFileInfo) => { controller.uploadArticleDetail(fileInfo, index) }}
      imgWidth="500px"
      imgHeight="300px"
    />
  }

  return <div key={'subdetail' + index} className={styles.detailContainer}>

    <div className={styles.detailContainerLeft}>
      <div className={styles.row}>
        <div className={styles.divInput}>
          <label>Type</label><br />
          <select className='formControl textbox' value={articleDetail.type} onChange={(e) => {
            controller.updateArticleDetail(index, 'type', e.target.value);
          }}>
            <option value="image" >Image</option>
            <option value="code">code</option>
            <option value="single code">single code</option>
            <option value="text">text</option>
          </select>
        </div>
        <div className={styles.divInput}>
          <label>Title</label><br />
          <input
            type="text"
            value={articleDetail.title}
            placeholder="Title"
            className={'formControl textbox'}
            name="category_name"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              // controller.setLink(e.target.value)
              controller.updateArticleDetail(index, 'title', e.target.value)
            }}
          />
        </div>
        <div className={styles.divInput}>
          <label>Index</label><br />
          <input
            type="text"
            value={articleDetail.asc_index}
            placeholder="index"
            className={'formControl textbox'}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              controller.updateArticleDetail(index, 'asc_index', e.target.value)
            }}
          />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.fullColumn}>
          <label>Before Description</label><br />
          <textarea
            value={articleDetail.before_description}
            placeholder="Before Description"
            className={'formControl textbox'}
            name="category_name"
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
              controller.updateArticleDetail(index, 'before_description', e.target.value)
            }}
          />
        </div>
      </div>


      <div className={styles.row}>
        <div className={styles.fullColumn}>
          {elementValue}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.fullColumn}>
          <label>After Description</label><br />
          <textarea
            value={articleDetail.after_description}
            placeholder="After Description"
            className={'formControl textbox'}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
              controller.updateArticleDetail(index, 'after_description', e.target.value)
            }}
          />
        </div>
      </div>
    </div>

    <div className={styles.detailContainerRight}>
      <Btn
        caption="Remove"
        btnType="btn-danger"
        icon="trash-alt"
        clickEvent={() => controller.removeArticleDetail(index)}
      />
      <Btn
        caption="Save"
        btnType="btn-green"
        icon="save"
        clickEvent={() => controller.submitArticleDetail(index)}
      />
      <Btn
        caption="Save & Add More Article Detail"
        btnType="btn-primary"
        icon="plus"
        clickEvent={controller.addArticleDetail}
      />
    </div>
  </div>
}

// type TArticleDetail = {
//   id?: number,
//   article_id?: number,
//   type?: number,
//   asc_index?: number,
//   title?: string,
//   value?: string,
//   before_description?: string,
//   after_description?: string,
//   created_at?: string,
//   updated_at?: string,
//   deleted_at?: string,
// };

export default function DetailContainer({ ...props }) {
  const listRef = useRef<HTMLDivElement>(null);
  const { controller } = props;
  const { articleDetails } = controller;

  const articleDetailElement =
    articleDetails.map((articleDetail: TArticleDetail, index: number) =>
      <SubElements key={'subElm' + index} controller={controller} articleDetail={articleDetail} index={index} ></SubElements>
    )

  useEffect(() => {
    //3️⃣ bring the last item into view    
    if (listRef.current !== null) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [articleDetails.length]);

  return <>
    <div className={styles.articleDetailMainContainer}>
      <div key={'articleDetailListContainer'} className={styles.articleDetailListContainer} ref={listRef}>
        {articleDetailElement}

      </div>

    </div>
  </>
}
