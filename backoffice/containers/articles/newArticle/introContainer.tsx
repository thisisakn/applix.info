import ImagePicker from '@/components/images/imagepicker.component';

import styles from '@/styles/page.new.module.css';

export default function IntroContainer({ ...props }) {
  const { controller } = props;
  return (<> <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
    <div className={styles.col50}>
      <div className={`${styles.row} ${styles.leftRight}`}>
        <div className={styles.col100}>
          <label>* Title</label>
          <input
            type="text"
            value={controller.title}
            placeholder="Title"
            className={'formControl textbox'}
            name="category_name"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              controller.setTitle(e.target.value)
            }}
          />
        </div>
      </div>
      <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop10px}`}>
        <div className={styles.col100}>
          <label>* Link</label>
          <input
            type="text"
            value={controller.link}
            placeholder="Link"
            className={'formControl textbox'}
            name="category_name"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              controller.setLink(e.target.value)
            }}
          />
        </div>
      </div>

      <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
        <div className={styles.col100}>
          <label>* Status</label>
          <div className={styles.leftRight}>
            <div>
              <input type="radio" id="Draft" name="fav_language" value="1" onChange={() => setStatus(1)} />
              <label htmlFor="html">Draft</label><br />
            </div>
            <div>
              <input type="radio" id="Publish" name="fav_language" value="2" onChange={() => setStatus(2)} />
              <label htmlFor="Publish">Publish</label><br />
            </div>
          </div>

        </div>
      </div>

    </div>

    <div className={styles.col50}>
      <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop10px}`}>
        <div className={styles.col50}>
          {/* <ImagePicker
            setState={setState}
            setCategoryImage={controller.categoryImage}
            setImageFile={setCategoryImageFile}
          /> */}
        </div>
      </div>
    </div>

  </div>




    <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
      <div className={styles.col100}>
        <label>* Meta Tag</label><br />
        <input
          type="text"
          value={controller.metaTag}
          placeholder="Meta tag for SEO"
          className={'formControl textbox'}
          name="metatag"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            controller.setMetaTag(e.target.value)
          }}
        />
      </div>
    </div>

    <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
      <div className={styles.col100}>
        <label>* Intro</label><br />
        <textarea
          type="text"
          value={controller.intro}
          placeholder="Introduction"
          className={'formControl textbox'}
          name="intro"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            controller.setIntro(e.target.value)
          }}
        />
      </div>
    </div>


    <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
      <div className={styles.col100}>
        <label>* Description</label><br />
        <textarea
          type="text"
          value={controller.description}
          placeholder="Description"
          className={'formControl textbox'}
          name="description"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            controller.setDescription(e.target.value)
          }}
        />
      </div>
    </div>
  </>
  );
}