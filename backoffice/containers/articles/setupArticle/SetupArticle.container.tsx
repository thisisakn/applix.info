import MainLayout from '@/layouts/mainLayout';
import IntroContainer from './IntroContainer';
import CategoryListContainer from './CategoryListContainer';
import DetailContainer from './DetailContainer';
import PreviewContainer from './PreviewContainer';

import Btn from '@/components/buttons/btn.component';
import styles from '@/styles/page.new.module.css';

type TType = 'infoElements' | 'categoryElements' | 'detailsElements' | 'previewElements';

export default function SetupArticleContainer({ ...props }) {
  const { controller, header } = props;
  const { activeTag } = controller;

  const activeTagCssName = [styles.divTab, styles.divTabActive].join(' ');
  const inactiveTagCssName = [styles.divTab].join(' ');

  const Tags = {
    infoElements: <IntroContainer controller={controller} />,
    categoryElements: <CategoryListContainer controller={controller} />,
    detailsElements: <DetailContainer controller={controller} />,
    previewElements: <PreviewContainer controller={controller} />
  }
  const ActiveContainer = Tags[activeTag as TType]

  const publishButton = controller.activeTag === 'previewElements' ?
    <Btn
      caption="Publish"
      btnType="btn-green"
      icon="book-reader"
      clickEvent={controller.clickNext}
    />
    : <></>

  const nextButton = controller.activeTag !== 'previewElements' ?
    <Btn
      caption="Next"
      btnType="btn-primary"
      icon="step-forward"
      clickEvent={controller.clickNext}
    />
    : <></>

  const previousButton = controller.activeTag !== 'infoElements' ?
    <Btn
      caption="Previous"
      btnType="btn-primary"
      icon="step-backward"
      clickEvent={() => {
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
        <div className={styles.divFooterChild}>
          {previousButton}

          {nextButton}

          {publishButton}
        </div>
      </footer>

    </main>
  </MainLayout>
}