import Image from 'next/image'
import React, { useEffect, useState } from "react";
import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

import Swal from 'sweetalert2';

import { getData, deleteData } from '@/utility/ajax.function';
import { dateFormat } from '@/utility/dateformat.function';
// begin custom
import MainLayout from '@/layouts/mainLayout';

import ImagePicker from '@/components/images/imagepicker.component';
import Btn from '@/components/buttons/btn.component';

import styles from '@/styles/page.new.module.css';

// end custom

interface IProps {
  query: any
}

export async function getServerSideProps(context: IProps) {
  const query = context.query;
  return { props: { query } }

}

export default function Article({ query }) {
  const _activeLink = "article";
  const _serviceName = "v1/dashboard/article";

  const _header = {
    title: "Article List",
    description: "this is description",
    pageName: "Article : List",
    activeLink: "article"
  };

  const [showLoadingBox, setShowLoadingBox] = useState(false);
  const [title, setTitle] = useState('');
  const [state, setState] = React.useState();
  const [category_image, setCategoryImage] = useState("")
  const [categoryImageFile, setCategoryImageFile] = useState(null);
  const [activeTag, setActiveTag] = useState('infoElements');

  function handleChange(e: { target: { value: any; }; }) {
    setTitle(e.target.value || "");
  }

  const infoElements = <>

    <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
      <div className={styles.col50}>
        <div className={`${styles.row} ${styles.leftRight}`}>
          <div className={styles.col100}>
            <label>* Title</label>
            <input
              type="text"
              value={title}
              placeholder="Title"
              className={'formControl textbox'}
              name="category_name"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setTitle(e.target.value)
              }}
            />
          </div>
        </div>
        <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop10px}`}>
          <div className={styles.col100}>
            <label>* Link</label>
            <input
              type="text"
              value={title}
              placeholder="Link"
              className={'formControl textbox'}
              name="category_name"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setTitle(e.target.value)
              }}
            />
          </div>
        </div>

        <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
          <div className={styles.col100}>
            <label>* Status</label>
            <div className={styles.leftRight}>
              <div>
                <input type="radio" id="Draft" name="fav_language" value="HTML" />
                <label htmlFor="html">Draft</label><br />
              </div>
              <div>
                <input type="radio" id="Publish" name="fav_language" value="HTML" />
                <label htmlFor="Publish">Publish</label><br />
              </div>
            </div>

          </div>
        </div>

      </div>

      <div className={styles.col50}>
        <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop10px}`}>
          <div className={styles.col50}>
            <ImagePicker
              setState={setState}
              setCategoryImage={setCategoryImage}
              setImageFile={setCategoryImageFile}
            />
          </div>
        </div>
      </div>

    </div>




    <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
      <div className={styles.col100}>
        <label>* Meta Tag</label><br />
        <input
          type="text"
          value={title}
          placeholder="Meta tag for SEO"
          className={'formControl textbox'}
          name="category_name"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setTitle(e.target.value)
          }}
        />
      </div>
    </div>

    <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
      <div className={styles.col100}>
        <label>* Intro</label><br />
        <textarea
          type="text"
          value={title}
          placeholder="Introduction"
          className={'formControl textbox'}
          name="category_name"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setTitle(e.target.value)
          }}
        />
      </div>
    </div>


    <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
      <div className={styles.col100}>
        <label>* Description</label><br />
        <textarea
          type="text"
          value={title}
          placeholder="Description"
          className={'formControl textbox'}
          name="category_name"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setTitle(e.target.value)
          }}
        />
      </div>
    </div></>

  const categoryElements = <>
    <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
      <div className={styles.col50}>
        <input type="checkbox" id="checkboxProgramming" />
        <label htmlFor='checkboxProgramming'>Programming</label>
      </div>
    </div>
    <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
      <div className={styles.col50}>
        <input type="checkbox" id="checkboxAws" />
        <label htmlFor='checkboxAws'>AWS</label>
      </div>
    </div>
    <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
      <div className={styles.col50}>
        <input type="checkbox" id="checkboxDevops" />
        <label htmlFor='checkboxDevops'>Devops</label>
      </div>
    </div>
  </>
  const detailsElements = <>
  </>
  const previewElements = <>
  </>
  type TType = 'infoElements' | 'categoryElements' | 'detailsElements' | 'previewElements';
  const Tags = {
    infoElements: infoElements,
    categoryElements: categoryElements,
    detailsElements: detailsElements,
    previewElements: previewElements
  }
  const activeTagCssName = [styles.divTab, styles.divTabActive].join(' ');
  const inactiveTagCssName = [styles.divTab].join(' ');
  return (
    <MainLayout
      head={_header}
      showLoadingBox={showLoadingBox}
    >
      <main className={styles.mainContainer}>
        <header className={styles.divHeader}>
          <div className={activeTag === 'infoElements' ? activeTagCssName : inactiveTagCssName}
            onClick={() => { setActiveTag('infoElements') }}
          >Info</div>
          <div className={activeTag === 'categoryElements' ? activeTagCssName : inactiveTagCssName}
            onClick={() => { setActiveTag('categoryElements') }}
          >Categories</div>
          <div className={activeTag === 'detailsElements' ? activeTagCssName : inactiveTagCssName}
            onClick={() => { setActiveTag('detailsElements') }}
          >Details</div>
          <div className={activeTag === 'previewElements' ? activeTagCssName : inactiveTagCssName}
            onClick={() => { setActiveTag('previewElements') }}
          >Preview</div>
        </header>

        <line className={styles.divLine} />

        <div className={styles.divBody}>

          {Tags[activeTag as TType]}


        </div>

        <line className={styles.divLine} />

        <footer className={styles.divFooter}>

          <Btn
            caption="Back"
            btnType="btn-secondary"
            icon="step-forward"
            clickEvent={(e) => {
              document.location = `/articles`;
            }}
          />

          <Btn
            caption="Previous"
            btnType="btn-primary"
            icon="step-backward"
            clickEvent={(e) => {
              document.location = `/articles/new`;
            }}
          />

          <Btn
            caption="Next"
            btnType="btn-secondary"
            icon="step-forward"
            clickEvent={(e) => {
              document.location = `/articles/new`;
            }}
          />

          <Btn
            caption="Save"
            btnType="btn-green"
            icon="plus-circle"
            clickEvent={(e) => {
              document.location = `/articles/new`;
            }}
          />


        </footer>

      </main>
    </MainLayout>
  )
}