import MainLayout from '@/layouts/mainLayout';

import IntroContainer from './introContainer';
import CategoryListContainer from './categoryListContainer';
import DetailContainer from './detailContainer';

import Btn from '@/components/buttons/btn.component';
import styles from '@/styles/page.new.module.css';


export default function NewArticleContainer({ ...props }) {
  const { controller, header } = props;
  const { activeTag } = controller;

  const activeTagCssName = [styles.divTab, styles.divTabActive].join(' ');
  const inactiveTagCssName = [styles.divTab].join(' ');

  type TType = 'infoElements' | 'categoryElements' | 'detailsElements' | 'previewElements';

  const Tags = {
    infoElements: <IntroContainer controller={controller} />,
    categoryElements: <CategoryListContainer controller={controller} />,
    detailsElements: <DetailContainer controller={controller} />,
    previewElements: <div></div>
  }
  const ActiveContainer = Tags[activeTag as TType]

  const nextButton = controller.activeTag !== 'previewElements' ?
    <Btn
      caption="Next"
      btnType="btn-primary"
      icon="step-forward"
      // clickEvent={async () => {
      //   //'infoElements' | 'categoryElements' | 'detailsElements' | 'previewElements'
      //   // if (controller.activeTag === 'infoElements') {
      //   //   const result = await controller.submitArticle();
      //   //   console.log('result', result)
      //   //   controller.setActiveTag('categoryElements')

      //   // }
      //   // else if (controller.activeTag === 'categoryElements') {
      //   //   controller.setActiveTag('detailsElements')
      //   // }
      //   // else if (controller.activeTag === 'detailsElements') {
      //   //   controller.setActiveTag('previewElements')
      //   // }

      // }}
      clickEvent={controller.clickNext}
    />
    : <></>

  const previousButton = controller.activeTag !== 'infoElements' ?
    <Btn
      caption="Previous"
      btnType="btn-primary"
      icon="step-backward"
      clickEvent={() => {
        //'infoElements' | 'categoryElements' | 'detailsElements' | 'previewElements'
        if (controller.activeTag === 'categoryElements') {
          controller.setActiveTag('infoElements')
        }
        else if (controller.activeTag === 'detailsElements') {
          controller.setActiveTag('categoryElements')
        }
        else if (controller.activeTag === 'previewElements') {
          controller.setActiveTag('detailsElements')
        }

      }}
    />
    : <></>

  return <MainLayout
    head={header}
    showLoadingBox={controller.showLoadingBox}
  >
    <main className={styles.mainContainer}>
      <header className={styles.divHeader}>
        <div className={styles.divTagHeader}>
          <div className={controller.activeTag === 'infoElements' ? activeTagCssName : inactiveTagCssName}
            onClick={() => { controller.setActiveTag('infoElements') }}
          >Info</div>
          <div className={activeTag === 'categoryElements' ? activeTagCssName : inactiveTagCssName}
            onClick={() => { controller.setActiveTag('categoryElements') }}
          >Categories</div>
          <div className={controller.activeTag === 'detailsElements' ? activeTagCssName : inactiveTagCssName}
            onClick={() => { controller.setActiveTag('detailsElements') }}
          >Details</div>
          <div className={activeTag === 'previewElements' ? activeTagCssName : inactiveTagCssName}
            onClick={() => { controller.setActiveTag('previewElements') }}
          >Preview</div>
        </div>
        <div className={styles.divHeaderChild}>
          <Btn
            caption="Back"
            btnType="btn-secondary"
            icon="step-backward"
            clickEvent={() => {
              document.location = `/articles`;
            }}
          />
        </div>
      </header>

      <line className={styles.divLine} />

      <div className={styles.divBody}>
        {ActiveContainer}
      </div>

      <line className={styles.divLine} />

      <footer className={styles.divFooter}>

        {previousButton}

        {nextButton}

        {/* <Btn
          caption="Save"
          btnType="btn-green"
          icon="plus-circle"
          clickEvent={() => {
            document.location = `/articles/new`;
          }}
        /> */}
      </footer>

    </main>
  </MainLayout>
}