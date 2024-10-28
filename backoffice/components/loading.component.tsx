import React, { useEffect, useState } from "react";

import styles from '@/styles/components/loadingbox.module.css';


export default function LoadingBox({ ...props }) {
  const [showLoadingBox, setShowLoadingBox] = useState(props.showLoadingBox);
  useEffect(() => {
    console.log('show', showLoadingBox)
  }, []);
  useEffect(() => {
    console.log('props.showLoadingBox show', showLoadingBox)
    setShowLoadingBox(props.showLoadingBox);
  }, [props.showLoadingBox]);

  if (showLoadingBox) {


    return (
      <div className={styles.mainContainer}>
        <div className={styles.innerContainer}>
          <img src="loading.svg" />
          <label className={styles.caption}>Please Wait a moment ...</label>
        </div>
      </div>
    );

  }
  else {
    return <></>
  }
}