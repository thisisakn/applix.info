import React, { ReactNode, useState } from "react";
import Link from 'next/link'

import { chunkArray } from '@/utility/chunkarray.function';

import styles from './navigator.module.css';

interface INavItem {
  icon: string
  name: string
  link: string
};
interface INavContainer {
  children?: ReactNode
  activeNavGroup?: boolean
  activeLink?: string
  items: INavItem[]
  title: string
}

export default function NavContainer({ ...props }: INavContainer) {

  // console.log('activelink',props.activeLink)
  const [isShow, setShow] = useState(props.activeNavGroup ? true : false);
  const { items } = props;
  console.log('\n\n\n\ncol', props, '\n\n\n\n')
  const chunkItems = chunkArray(items, 2);

  const itemList = chunkItems.map((rows, ii) => {
    const colList = rows.map((col, iii) => {
      // console.log('\n\n\n\ncol', col, '\n\n\n\n')
      const className = col.link == props.activeLink ? styles.colActive : styles.col;
      return (<div key={"itemListDivKey" + ii + "itemListChild" + iii} className={className} >

        <Link key={"linkKey" + ii} href={"/" + col.link}>
          <i key={"iKey" + ii} className={'fas fa-' + col.icon} style={{ fontSize: 25, marginBottom: 10 }} />
          <span key={"spKey" + ii} >{col.name}</span>
        </Link>
      </div>)
    })

    if (rows.length % 2 != 0) {
      colList.push(<div key={"empty" + ii} className={styles.col} ></div>);
    }

    return (
      <div key={"keyItem" + ii} className={styles.row}>
        {
          colList
        }
      </div>
    );
  });


  const onTitleClick = () => {
    //isShow = !isShow;
    setShow(!isShow);
  }

  return (
    <div className={styles.container}>
      <div onClick={onTitleClick} className={styles.title}>
        <div className={styles.titleLeft}>

        </div>
        <div className={styles.titleMid}>
          {props.title}
        </div>

        <div className={styles.titleRight}>
          <i className={" fas fa-" + (isShow ? "chevron-circle-down" : "chevron-circle-right")} />
        </div>
      </div>
      <div className={`${styles.content} ${isShow ? styles.show : styles.hidden}`}>
        {itemList}
      </div>
    </div>
  );
}