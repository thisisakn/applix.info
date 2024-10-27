import { useRouter } from 'next/router'

import Link from 'next/link'
import React, { useEffect, useState } from "react";
import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

// begin custom
import DashboardLayout from 'AdminDashboard/layouts/dashboard';
import ImagePicker from 'AdminDashboard/components/images/imagepicker';
import CategoryPicker from 'AdminDashboard/components/pickers/categorypicker';

import Swal from 'sweetalert2';

import {updateFormData,b64toBlob,getDetail} from 'AdminDashboard/functions/ajax';
import {ShowError} from 'AdminDashboard/functions/showerror';

import styles from 'AdminDashboard/styles/page.new';

// end custom

export async function getServerSideProps(context) {
    const query = context.query;
    return { props: { query } }
}

export default function Category({ query }) {

    const router = useRouter()
    const { pid } = router.query

    const _serviceName = "category";
    const _header = {
        "title":"Category : Detail",
        "description" : "this is description",
        "pageName"  :   "Category : Detail",
        "activeLink" : "category"
    };

    const [showLoadingBox,setShowLoadingBox] = useState(false);
    const [category_name, setCategoryName] = useState("");
    const [category_image, setCategoryImage] = useState("");
    const [categoryImageFile, setCategoryImageFile] = useState(null);
    //category dialog box
    const [categoryBoxSearch, setCategoryBoxSearch] = useState("");
    const [showCategoryPicker, setShowCategoryPicker] = useState(false);
    const [categoryBoxPage_at, setCategoryBoxPage_at] = useState(1);
    const [parent_category_id, setParent_category_id] = useState(0);
    const [parent_category_name, setParent_category_name] = useState("");

    const [data, setData] = useState(null);
    
    // useEffect(()=>{
    //     console.log('showLoadingBox',showLoadingBox)
    // },[showLoadingBox])
    useEffect(async () => {
        if(isNaN(pid)){
            document.location = "category";
        }

        let _parameters = {
            id : pid
        }
        let res = await getDetail(_parameters,_serviceName);

        setData(res);
        setCategoryName(res.name);
        setParent_category_id(res.parent_id);
        setParent_category_name(res.parent_name);
        setCategoryImage(publicRuntimeConfig.NEXT_PUBLIC_ImageDomain+"category/big/"+res.image);
        
     }, []);

    let categoryPickerData;

    const [state, setState] = React.useState();


    /*
    category box handler
    */
    
   /*
   end category box
   */

    function handleChange(e) {
        setCategoryName(e.target.value||"");
        
    }

    const categoryDialogBoxCancelEvent = (e) =>{
        setShowCategoryPicker(false);
    }
    const categoryDialogBoxOkEvent = (e,i) =>{
        // setState({
        //     showCategoryPicker : false
        // });
        
    }

    const chooseCategoryEvent = (e) =>{
        setShowCategoryPicker(true);
    }
  
    const onCreate = async e =>{
        
        var payLoad = new FormData();

        // if(category_image!=""){
        //     var block = category_image.split(";");
        //     // Get the content type of the image
        //     var contentType = block[0].split(":")[1];// In this case "image/gif"
        //     // get the real base64 content of the file
        //     var realData = block[1].split(",")[1];// In this case "R0lGODlhPQBEAPeoAJosM...."
        //     var blob = b64toBlob(realData, contentType);
        //     payLoad.append('image',blob,'dump.jpg');
        // }

       // alert(parent_category_id)
        setShowLoadingBox(true);
        payLoad.append('id',pid);
        payLoad.append('category_name',category_name);
        payLoad.append('parent_id',parent_category_id);
        if(categoryImageFile)
        {
            payLoad.append('category_image',categoryImageFile);
        }
        let res = await updateFormData(payLoad,_serviceName);
        setShowLoadingBox(false);
        if(res.statusCode==200){
            Swal.fire(
                'Good job!',
                'Successfully Updated!',
                'success'
            ).then(f=>{
               // document.location = _serviceName + '/detail/' + res.response.data.id;
            });
        }
        else{
            console.log('res',res)
            ShowError("Please Check the following.",res.response);
        }
    }
    

   
   
    if (!data) return(
        <DashboardLayout
        head={
            _header
        }
        showLoadingBox={showLoadingBox}
        >
            Loading...
        </DashboardLayout>
    );

    return (
        <DashboardLayout
        head={ _header}
        showLoadingBox={showLoadingBox}
        dialogBox={
            <CategoryPicker 
                show={showCategoryPicker}
                title   ="Please Choose Category"
                onCloseEvent = {categoryDialogBoxCancelEvent}
                onOKEvent = {categoryDialogBoxOkEvent}
                categoryPickerData = {categoryPickerData}

                searchWord  =   {categoryBoxSearch}
                setCategoryBoxSearch = {setCategoryBoxSearch}
                page_at ={categoryBoxPage_at}
                setCategoryBoxPage_at={setCategoryBoxPage_at}
                category_id={parent_category_id}
                setParent_category_id={setParent_category_id}
                setParent_category_name={setParent_category_name}

                image={publicRuntimeConfig.NEXT_PUBLIC_ImageDomain+"category/small/"}
            />
        }
        >
           
           <div className={styles.mainContainer}>
           
            <div className={styles.mainContainerHead}>
                <div className={styles.mainContainerHeadLeft}>
                    * Please careful, the fields with the star must be filled up.
                </div>
                <div className={styles.mainContainerHeadRight}>
                    <Link href="/category">
                        <a className={`btn btn-secondary`}>
                            Back
                        </a>
                    </Link>
                </div>
            </div>
            <div className={styles.mainContainerBody}>
               
                <form className={`${styles.frm} ${styles.marginTop20px}`}>
                  
                    <div className={`${styles.row} ${styles.leftRight} ${styles.marginTop20px}`}>
                        <div className={styles.col50}>
                                <div className={`${styles.row} ${styles.upDown} ${styles.martinBottom20px}`}>
                                    <div className={`${styles.col100} ${styles.martinBottom10px}`}>
                                        <span >
                                            * Category Name
                                        </span>
                                    </div>
                                    <div className={styles.col100}>
                                        <input 
                                            type="text"
                                            value={category_name}
                                            placeholder="Category Name"
                                            className={'formControl textbox'}
                                            name="category_name"
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className={`${styles.row} ${styles.upDown} ${styles.martinBottom20px}`}>
                                    <div className={`${styles.col100} ${styles.martinBottom10px}`}>
                                        <span >
                                            * Parent Category
                                        </span>
                                    </div>
                                    <div className={styles.col100}>
                                        <div className={`${styles.row} ${styles.leftRight} ${styles.colCenterMiddle}`}>
                                            <div className={styles.col80}>
                                                <input 
                                                    type="hidden"
                                                    value={parent_category_id}
                                                    placeholder="Parent Category"
                                                    className={'formControl textbox'}
                                                    name="parent_id"
                                                    onChange={handleChange}
                                                />
                                                <input 
                                                    type="text"
                                                    value={parent_category_name}
                                                    placeholder="Parent Category"
                                                    className={'formControl textbox'}
                                                    name="parent_category_name"
                                                    onChange={handleChange}
                                                    readOnly
                                                />
                                            </div>
                                            <div className={`${styles.col20} ${styles.martinLeft10px}`}>
                                                <span
                                                    className={`btn btn-light`}
                                                    onClick={chooseCategoryEvent}
                                                >
                                                    Choose
                                                </span>
                                            </div>
                                        </div>
                                        
                                    </div>
                                </div>
                               
                        </div>
                        
                        <div className={`${styles.col50} ${styles.imagepickerContainer}`} >
                            <ImagePicker  
                                setState={setState} 
                                setCategoryImage={setCategoryImage}
                                image={category_image||null}  
                                setImageFile={setCategoryImageFile}
                            />
                        </div>
                    </div>
                    <div className={`${styles.row} ${styles.upDown} ${styles.marginTop20px} ${styles.colCenterMiddle}`}>
                        <span
                            className={`btn btn-primary`}
                            onClick={onCreate}
                        >
                            Update
                        </span>
                    </div>
                </form>

                
               
            </div>
           </div>
        </DashboardLayout>
    )
}