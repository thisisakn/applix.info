import React, { useEffect, useRef, useState } from "react";

import {readURL,readURLFile} from 'AdminDashboard/functions/file';

import styles from 'AdminDashboard/styles/components/business/businessmedia';

export default function BusinessMedia({...props}){

    const logoImageFile = useRef( null );
    const logoImageContainer = useRef( null );

    const coverImageFile = useRef( null );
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
    // const onLogoContainerClick=()=>{
    //     logoImageFile.current.click();
    // }
    // const onCoverContainerClick=()=>{
    //     coverImageFile.current.click();
    // }
    // const onLogoContainerChange=(e)=>{
    //     const img = e.target.files[0];
    //     props.setBusinessProfileImageValidate(true);
    //     props.setBusinessProfileImage(img);
    //     readURL(logoImageFile.current,logoImageContainer.current);
    // }
    // const onCoverContainerChange=(e)=>{
    //     const img = e.target.files[0];
    //     props.setBusinessCoverImageValidate(true);
    //     props.setBusinessCoverImage(img);
    //     readURL(coverImageFile.current,coverImageContainer.current);
    // }

    return(
        <div className={styles.mainContainer}>

            <input 
                type="file"
                style={{display:"none"}}
                ref={logoImageFile}
                onChange={(e)=>props.onLogoContainerChange(e,logoImageFile,logoImageContainer)}
                name="pickerImg"
                accept="image/png, image/jpeg"
            />
            <input 
                type="file"
                style={{display:"none"}}
                ref={coverImageFile}
                onChange={(e)=>props.onCoverContainerChange(e,coverImageFile,coverImageContainer)}
                name="pickerImg"
                accept="image/png, image/jpeg"
            />
            <div 
                key="businessCoverImage"
                ref={logoImageContainer}
                className={`${styles.logoContainer} ${props.business_profile_image_validate?null:'inputError'}`}
                onClick={(e)=>props.onLogoContainerClick(e,logoImageFile)}
            >
                Click on me to Choose Logo.
            </div>
            <div 
                ref={coverImageContainer}
                className={`${styles.CoverImageContainer} ${props.business_cover_image_validate?null:'inputError'}`}
                onClick={(e)=>props.onCoverContainerClick(e,coverImageFile)}
            >
            Click on me to Choose Cover Image.
            </div>
        </div>
    );
}