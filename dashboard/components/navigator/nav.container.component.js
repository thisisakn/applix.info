import React, { useEffect, useState } from "react";
import Link from 'next/link'

import {chunkArray} from 'AdminDashboard/functions/chunkarray';

import styles from 'AdminDashboard/styles/components/navigator';

export default function NavContainer({ children, ...props }) {

   // console.log('activelink',props.activeLink)
    const [isShow, setShow] = useState(props.activeLink?true:false);
    const {items} = props;
    let chunkItems = chunkArray(items,2);

    let itemList = chunkItems.map((rows,ii)=>{
        let colList = rows.map((col,iii)=>{
            return (<div key={"itemlistdivkey"+ii+"itemlistchild"+iii} className={styles.col} >

                        <Link key={"linkkey"+ii} href={"/"+col.link}>
                                <i key={"ikey"+ii} className={'fas fa-'+col.icon} style={{fontSize:25,marginBottom:10}} />
                                <span key={"spkey"+ii} >{col.name}</span>
                        </Link>
                    </div>)
        })

        if(rows.length%2!=0){
            colList.push(<div key={"empty"+ii} className={styles.col} ></div>);
        }

        return (
            <div key={"keyitem"+ii} className={styles.row}>
            {
                colList
            }
            </div>
        );
    });

    //let isShow = props.isActiveLink;

    const onTitleClick =e=>{
        //isShow = !isShow;
        setShow(!isShow);
    }
    let icon = "";
    switch(props.title){
        case "General":
            icon = "home";
            break;
        case "People":
            icon = "users";
            break;
        case "Role & Permission":
            icon = "users-cog";
            break;
        case "SetUp":
            icon = "cube";
            break;
        case "Location":
            icon = "map-marked-alt";
            break;
        default :
        break;
    }
    // <i className={ " fas fa-"+icon} style={{fontSize:20,color:"var(--white)"}} />
    return(
        <div className={styles.container}>
            <div onClick={onTitleClick} className={styles.title}>
                <div className={styles.titleLeft}>
                   
                </div>
                <div className={styles.titleMid}>
                {props.title}
                </div>
                
                <div className={styles.titleRight}>
                    <i className={ " fas fa-"+(isShow?"chevron-circle-down":"chevron-circle-right")} />
                </div>
            </div>
            <div className={`${styles.content} ${isShow?styles.show:styles.hidden}`}>
                {itemList}
            </div>
        </div>
    );
}