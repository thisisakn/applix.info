import React, { useEffect, useState,useRef } from "react";
import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

import Btn,{CategoryButton} from 'AdminDashboard/components/buttons/btn';

import styles from 'AdminDashboard/styles/components/business/businesscategory';

export default function CategoryScrollContainer({ ...props }) {

    const cardMainScrollContainer = useRef( null );
   
    // useEffect(async () => {
        
    // }, []);

    const onCategoryCardClick=(e,item)=>{
        let obj = props.selectedCategoryValues.find(ele => (ele.id==item.id));
        let tmp = props.selectedCategoryValues;
        var index = tmp.indexOf(obj);

        if(index==-1){
            let obj = {"id":item.id,"name":item.name};
            tmp.push(obj);
            props.setSelectedCategoryValue([...tmp])
        }
        else{
            tmp.splice(index,1);
            props.setSelectedCategoryValue([...tmp])
        }
    }

    const onCardScrollLeft=()=>{
        let xPosition = cardMainScrollContainer.current.scrollLeft-324;
        
        cardMainScrollContainer.current.scroll({
            top: 0,
            left:xPosition,
            behavior:'smooth'
        });
    }

    const onCardScrollRight=()=>{
        let xPosition = cardMainScrollContainer.current.scrollLeft+324;
        cardMainScrollContainer.current.scroll({
            top: 0,
            left: xPosition,
            behavior:'smooth'
          });
    }

    const onDeleteEvent=(e,_id)=>{
        let tmp = props.selectedCategoryValues;
        let obj = props.selectedCategoryValues.find(ele => (ele.id==_id));
        var index = tmp.indexOf(obj);
        tmp.splice(index,1);
        props.setSelectedCategoryValue([...tmp])
    }

    let selectedCategoryList = props.selectedCategoryValues.map((x,i)=>{
        return <CategoryButton key={"categorybutton"+x.id} categoryid={x.id} caption={x.name} onDeleteEvent={onDeleteEvent} />
    });
    let categoryList = props.categoryData.map(x=>{

        let isSelected = props.selectedCategoryValues.find(elm=>(elm.id==x.id)) == undefined ? false : true;

        return (
            <div 
                key={"div"+x.name} 
                className={`${styles.cardContainer} ${isSelected?styles.selectedCardContainer:styles.cardContainer} `}
                onClick={e=>onCategoryCardClick(e,x)}
            >
                <div className={styles.card}>
                    <div className={styles.cardImage} style={{backgroundImage:`url("${publicRuntimeConfig.NEXT_PUBLIC_ImageDomain+'category/big/'+x.image}"`}}>
                        
                    </div>
                    <div className={styles.cardCaption}>{x.name}</div>
                </div>
            </div>
        );
    });

    return (
        <div className={styles.CategoryComponentContainer}>
            <div className={styles.cardMainContainer}>
                <div className={styles.cardLeftRightArrow} onClick={onCardScrollLeft} >
                    <i className="fas fa-chevron-circle-left"></i>
                </div>
                <div className={styles.cardMainScrollContainer} ref={cardMainScrollContainer}>
                    {categoryList}
                </div>
                <div className={styles.cardLeftRightArrow} onClick={onCardScrollRight}>
                    <i className="fas fa-chevron-circle-right"></i>
                </div>
            </div>
            <div className={styles.selectedCategoryContainer}>
               {selectedCategoryList}
            </div>
        </div>
            
        
    );

}