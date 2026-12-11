import React from "react";

import ImagePicker from '@/components/images/imagepicker.component';

import styles from './introContainer.module.css';

export default function IntroContainer({ ...props }) {
  const { controller } = props;

  const ArticleImage = controller.imageDomain + 'articles/' +controller.articleImage;
  console.log('ArticleImage===>',ArticleImage)
  return (<>
    <div className={styles.mainContainer}>
      <div className={styles.mainUp}>
        <div className={styles.mainLeft}>
          <div className={styles.row}>
            <label>* Title</label>
            <input
              type="text"
              value={controller.title}
              placeholder="Title"
              className={'textbox'}
              name="category_name"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                controller.setTitle(e.target.value)
              }}
            />
          </div>
          <div className={styles.row}>
            <label>* Link</label>
            <input
              type="text"
              value={controller.link}
              placeholder="Link"
              className={'textbox'}
              name="category_name"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                controller.setLink(e.target.value)
              }}
            />
          </div>
          <div className={styles.row}>
            <label>* is Featured</label>

            <div className={styles.radioContainers}>
              <div>
                <input type="radio" id="no" name="fav_language" value="1" onChange={() => controller.setIsFeatured(false)} checked={controller.isFeatured == false} />
                <label htmlFor="no">no</label><br />
              </div>
              <div>
                <input type="radio" id="yes" name="fav_language" value="2" onChange={() => controller.setIsFeatured(true)} checked={controller.isFeatured == true} />
                <label htmlFor="yes">Yes</label><br />
              </div>
            </div>
          </div>

          <div className={styles.row}>
            <label>* Meta Tag</label>
            <input
              type="text"
              value={controller.metaTag}
              placeholder="Meta tag description for the SEO"
              className={'textbox'}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                controller.setMetaTag(e.target.value)
              }}
            />
          </div>
        </div>
        <div className={styles.imageContainer}>
          <ImagePicker
            // setCategoryImage={controller.categoryImage}
            // setFileInfo={setFileInfo}
            image={ArticleImage}
            callBack={controller.uploadImage}
            imgWidth="80%"
            imgHeight="80%"
          />
        </div>
      </div>

      <div className={styles.mainBottom}>
        <div className={styles.row}>
          <label>* Intro</label>
          <textarea
            value={controller.intro}
            placeholder="Title"
            className={'textbox'}
            name="category_name"
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
              controller.setIntro(e.target.value)
            }}
            rows={4}
          />
        </div>
        <div className={styles.row}>
          <label>* Description</label>
          <textarea
            value={controller.description}
            placeholder="Title"
            className={'textbox'}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
              controller.setDescription(e.target.value)
            }}
            rows={5}
          />
        </div>
      </div>
    </div>
  </>
  );
}