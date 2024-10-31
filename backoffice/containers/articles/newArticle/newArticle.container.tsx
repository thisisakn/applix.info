import { useMemo } from 'react';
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


  // const ActiveContainer = useMemo(() => {
  //   const Tags = {
  //     infoElements: <IntroContainer controller={controller} />,
  //     categoryElements: <CategoryListContainer controller={controller} />,
  //     detailsElements: <DetailContainer controller={controller} />,
  //     previewElements: <div></div>
  //   }
  //   return Tags[activeTag as TType]
  // }, [
  //   controller,
  //   activeTag
  // ]);
  const Tags = {
    infoElements: <IntroContainer controller={controller} />,
    categoryElements: <CategoryListContainer controller={controller} />,
    detailsElements: <DetailContainer controller={controller} />,
    previewElements: <div></div>
  }
  const ActiveContainer = Tags[activeTag as TType]
  return <MainLayout
    head={header}
    showLoadingBox={controller.showLoadingBox}
  >
    <main className={styles.mainContainer}>
      <header className={styles.divHeader}>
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
      </header>

      <line className={styles.divLine} />

      <div className={styles.divBody}>

        {ActiveContainer}


      </div>

      <line className={styles.divLine} />

      <footer className={styles.divFooter}>

        <Btn
          caption="Back"
          btnType="btn-secondary"
          icon="step-forward"
          clickEvent={() => {
            document.location = `/articles`;
          }}
        />

        <Btn
          caption="Previous"
          btnType="btn-primary"
          icon="step-backward"
          clickEvent={() => {
            document.location = `/articles/new`;
          }}
        />

        <Btn
          caption="Next"
          btnType="btn-secondary"
          icon="step-forward"
          clickEvent={() => {
            document.location = `/articles/new`;
          }}
        />

        <Btn
          caption="Save"
          btnType="btn-green"
          icon="plus-circle"
          clickEvent={() => {
            document.location = `/articles/new`;
          }}
        />
      </footer>

    </main>
  </MainLayout>
}