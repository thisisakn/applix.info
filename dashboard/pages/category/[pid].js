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

import {updateFormData,b64toBlob,getDetail,onImageUpload} from 'AdminDashboard/functions/ajax';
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

    const _serviceName = "admin/category";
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
    const [image_id, setImageId] = useState(0);
    const [meta_data, setMetaData] = useState("");
    const [description, setDescription] = useState("");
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
    useEffect(() => {

      async function FetchData(){
        if(isNaN(pid)){
          document.location = "category";
        }

        let _parameters = {
            id : pid
        }
        let res = await getDetail(_parameters,_serviceName);
        console.log('res',res)
        if(!res.status){
          window.location = "category";
        }
        setData(res.data);
        setCategoryName(res.data.name);
        console.log('res.data.name',res.data.name);
        console.log('res.data.image_id',res.data.image_id);
        setImageId(res.data.image_id);
        setMetaData(res.data.meta)
        setDescription(res.data.description)
        setParent_category_id(res.data.parent_id);
        setParent_category_name(res.data.parent_name);
        setCategoryImage(publicRuntimeConfig.NEXT_PUBLIC_ImageDomain+res.data.image+'-100'+res.data.file_extenstion);
        
      }
      FetchData();
        
     }, []);//end useEffect

    let categoryPickerData;

    const [state, setState] = React.useState();


    /*
    category box handler
    */
    
   /*
   end category box
   */

    function handleChange(e) {
      console.log(e)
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
  
    // const onImageUpload = async (input)=>{
    //   if (input.files && input.files[0]) {
    //     let file = input.files[0];
    //     if (file.type.match('image.*')) {
    //       console.log('input.files[0]',input.files[0])

    //     }
    //   }
    // }

    const onCreate = async e =>{
        
        var payLoad = new FormData();
        setShowLoadingBox(true);
        payLoad.append('id',pid);
        payLoad.append('name',category_name);
        payLoad.append('parent_id',parent_category_id);
        payLoad.append('image',image_id);
        payLoad.append('meta',meta_data);
        payLoad.append('description',description)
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
                    <Link href="/category" className={`btn btn-secondary`}>
                            Back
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
                                            onChange={(e)=> setCategoryName(e.target.value||"")}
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
                                                />
                                                <input 
                                                    type="text"
                                                    value={parent_category_name}
                                                    placeholder="Parent Category"
                                                    className={'formControl textbox'}
                                                    name="parent_category_name"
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
                                <div className={`${styles.row} ${styles.upDown} ${styles.martinBottom20px}`}>
                                    <div className={`${styles.col100} ${styles.martinBottom10px}`}>
                                        <span >
                                            * Description
                                        </span>
                                    </div>
                                    <div className={styles.col100}>
                                        <textarea 
                                            type="text"
                                            value={description}
                                            placeholder="Description"
                                            className={'formControl textbox'}
                                            name="description"
                                            onChange={(e)=> setDescription(e.target.value||"")}
                                        />
                                    </div>
                                </div>
                                <div className={`${styles.row} ${styles.upDown} ${styles.martinBottom20px}`}>
                                    <div className={`${styles.col100} ${styles.martinBottom10px}`}>
                                        <span >
                                            * Meta Data
                                        </span>
                                    </div>
                                    <div className={styles.col100}>
                                        <textarea 
                                            type="text"
                                            value={meta_data}
                                            placeholder="Meta"
                                            className={'formControl textbox'}
                                            name="meta"
                                            onChange={(e)=> setMetaData(e.target.value||"")}
                                        />
                                    </div>
                                </div>
                               
                        </div>
                        
                        <div className={`${styles.col50} ${styles.imagepickerContainer}`} >
                            <ImagePicker  
                                setState={setState} 
                                setCategoryImage={setCategoryImage}
                                image={category_image||null}  
                                setImageFile={setCategoryImageFile}
                                onImageUpload={async (input)=>{
                                  let uploadResult = await onImageUpload(input,'category');
                                  console.log('uploadResult',uploadResult)
                                  setImageId(uploadResult.response.data.id);
                                 // setImageId(uploadResult.)
                                }}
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