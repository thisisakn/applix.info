import React, { useEffect, useRef, useState } from "react";

import Btn,{CategoryButton} from 'AdminDashboard/components/buttons/btn';
import CountryPicker from "AdminDashboard/components/pickers/countrypicker";

import { generateId } from "AdminDashboard/functions/id";
import {readURLFile} from 'AdminDashboard/functions/file';

import styles from 'AdminDashboard/styles/components/business/businesspreview';



export default function BusinessPreview({...props}){
    
    const logoImageContainer = useRef( null );

    const coverImageContainer = useRef( null );

    useEffect(async () => {
        console.log('useEffect business media',props.business_profile_image)
        if(props.business_profile_image){
            readURLFile(props.business_profile_image,logoImageContainer.current);
        }
        if(props.business_cover_image){
            readURLFile(props.business_cover_image,coverImageContainer.current);
        }
    },[]);


    let categoryList = props.selectedCategoryValues.map(element=>{
        return <div>
            {element.name}
        </div>
    });

    let branchList = props.branches.map(element=>{
        return <div className={styles.branchContainer}>
            <div className={styles.branchName}>
            {element.name}
            </div>
            <div className={styles.businessInfoflexRow}>
                <div className={styles.businessinfoColumnLeft}>
                        Country : 
                </div>
                <div className={styles.col70}> {element.selected_country_text}</div>
            </div>
            <div className={styles.businessInfoflexRow}>
                <div className={styles.businessinfoColumnLeft}>
                        State & Division : 
                </div>
                <div className={styles.col70}> {element.selected_state_division_text}</div>
            </div>
            <div className={styles.businessInfoflexRow}>
                <div className={styles.businessinfoColumnLeft}>
                        Township : 
                </div>
                <div className={styles.col70}> {element.selected_township_text}</div>
            </div>
            <div className={styles.businessInfoflexRow}>
                <div className={styles.businessinfoColumnLeft}>
                        Address : 
                </div>
                <div className={styles.col70}> {element.address}</div>
            </div>
        </div>
    });
    return(
        <div className={styles.mainContainer}>
            <div className={styles.tabTitle} >
                <label>Business Information</label>
            </div>
            <div className={styles.businessInfoContainer}>
               <div className={styles.businessInfoflexRow}>
                    <div className={styles.businessinfoColumnLeft}>
                         Business Name : 
                    </div>
                    <div className={styles.col70}> {props.business_name}</div>
               </div>
               <div className={styles.businessInfoflexRow}>
                    <div className={styles.businessinfoColumnLeft}>
                    Business Info : </div>
                    <div className={styles.col70}> {props.business_information}</div>
               </div>

               <div className={styles.businessInfoflexRow}>
                    <div className={styles.businessinfoColumnLeft}>
                    Business eMail : </div>
                    <div className={styles.col70}> {props.business_email||"-"}</div>
               </div>

               <div className={styles.businessInfoflexRow}>
                    <div className={styles.businessinfoColumnLeft}>
                    Business website : </div>
                    <div className={styles.col70}> {props.business_website||"-"}</div>
               </div>

               <div className={styles.businessInfoflexRow}>
                    <div className={styles.businessinfoColumnLeft}>
                    Business Facebook : </div>
                    <div className={styles.col70}> {props.business_facebook||"-"}</div>
               </div>
               <div className={styles.businessInfoflexRow}>
                    <div className={styles.businessinfoColumnLeft}>
                    Business twitter : </div>
                    <div className={styles.col70}> {props.business_twitter||"-"}</div>
               </div>

               <div className={styles.businessInfoflexRow}>
                    <div className={styles.businessinfoColumnLeft}> 
                    Business Vision : </div>
                    <div className={styles.col70}> {props.business_vision||"-"}</div>
               </div>
               <div className={styles.businessInfoflexRow}>
                    <div className={styles.businessinfoColumnLeft}> 
                    Business Mission : </div>
                    <div className={styles.col70}> {props.business_mission||"-"}</div>
               </div>
            </div>

            <div className={styles.tabTitle} >
            <label>Category</label>
            </div>
            <div className={styles.subContainer}>
                <div className={styles.flexRow}>
                        <div className={styles.businessinfoColumnLeft}> 
                            Business Category(ies) : 
                        </div>
                        <div className={styles.businessCategoryColumnRight}> 
                            {categoryList}
                        </div>
                </div>
            </div>

            <div className={styles.tabTitle} >
            <label>Media</label>
            </div>
            <div className={styles.subContainer}>
                <div className={styles.mediaContainer} >
                    <div 
                        className={`${styles.profileImageContainer}`}
                        ref={logoImageContainer}
                    >
                    </div>
                    <div 
                        className={`${styles.coverImageContainer}`}
                        ref={coverImageContainer}
                    >
                    </div>
                </div>
            </div>

            <div className={styles.tabTitle} >
                <label>Branches</label>
            </div>
            <div className={styles.subContainer}>
            {branchList}
            </div>

        </div>
    );
}