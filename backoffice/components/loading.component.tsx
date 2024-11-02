import React, { useEffect, useState } from "react";
import Image from 'next/image'

import styles from '@/styles/components/loadingbox.module.css';


export default function LoadingBox({ ...props }) {
  const [showLoadingBox, setShowLoadingBox] = useState(props.showLoadingBox);
  // useEffect(() => {
  //   console.log('show', showLoadingBox)
  // }, []);
  useEffect(() => {
    // console.log('props.showLoadingBox show', showLoadingBox)
    setShowLoadingBox(props.showLoadingBox);
  }, [props.showLoadingBox]);

  if (showLoadingBox) {


    return (
      <div className={styles.mainContainer}>
        <div className={styles.innerContainer}>
          <Image src="loading.svg"
            width={100}
            height={100}
            alt="Loading"
          />
          <label className={styles.caption}>Please Wait a moment ...</label>
        </div>
      </div>
    );

  }
  else {
    return <></>
  }
}