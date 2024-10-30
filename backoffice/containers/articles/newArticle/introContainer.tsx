import ImagePicker from '@/components/images/imagepicker.component';

import styles from './introContainer.module.css';

export default function IntroContainer({ ...props }) {
  const { controller } = props;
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
            <label>* Status</label>
            {/* <select className='selectbox'>
              <option>Draft</option>
              <option>Publish</option>
            </select> */}

            <div className={styles.radioContainers}>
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
            // setState={setState}
            // setCategoryImage={controller.categoryImage}
            // setImageFile={setCategoryImageFile}
            imgWidth="80%"
            imgHeight="80%"
          />
        </div>
      </div>

      <div className={styles.mainBottom}>
        <div className={styles.row}>
          <label>* Intro</label>
          <textarea
            type="text"
            value={controller.intro}
            placeholder="Title"
            className={'textbox'}
            name="category_name"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              controller.setIntro(e.target.value)
            }}
            rows="5"
          />
        </div>
        <div className={styles.row}>
          <label>* Description</label>
          <textarea
            type="text"
            value={controller.description}
            placeholder="Title"
            className={'textbox'}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              controller.setDescription(e.target.value)
            }}
            rows="5"
          />
        </div>
      </div>
    </div>
  </>
  );
}