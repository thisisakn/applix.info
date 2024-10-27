import { useRouter } from 'next/router'
import React, { useEffect, useState } from "react";

// begin custom
import DashboardLayout from 'AdminDashboard/layouts/dashboard';
import ImagePicker from 'AdminDashboard/components/images/imagepicker';
import MultiCategoryTreeView from 'AdminDashboard/components/pickers/multiCategoryTreeView';

import Swal from 'sweetalert2';

import {submitFormData,b64toBlob,getDetail} from 'AdminDashboard/functions/ajax';
//import {updateFormData,b64toBlob,getDetail} from 'AdminDashboard/functions/ajax';
import {ShowError} from 'AdminDashboard/functions/showerror';

import styles from 'AdminDashboard/styles/page.new';

import Btn,{CategoryButton} from 'AdminDashboard/components/buttons/btn';

// end custom

export async function getServerSideProps(context) {
    const query = context.query;
    return { props: { query } }
}

export default function Brand({ query }) {
    const router = useRouter()
    const { unitId } = router.query;

    const _serviceName = "unit";
    const _header = {
        "title":"Unit : Detail",
        "description" : "this is description",
        "pageName"  :   "Unit : Detail",
        "activeLink" : "unit"
    };

    const [state, setState] = React.useState();

    const [unit_name, setUnitName] = useState("")
    const [unit_symbol, setUnitSymbol] = useState("")
    const [category_image, setCategoryImage] = useState("")
    const [showCategoryPicker, setShowCategoryPicker] = useState(false)

    const [selectedCategoryValues,setSelectedCategoryValue] = useState([]);
    
    useEffect(async () => {
        if(isNaN(unitId)){
            document.location = _serviceName;
        }

        let _parameters = {
            id : unitId
        }
        let res = await getDetail(_parameters,_serviceName);

        // setData(res);
        setUnitName(res.name);
        setUnitSymbol(res.symbol);
        let tmpCategories = res.categories;
        setSelectedCategoryValue([...tmpCategories])
        // setParent_category_id(res.parent_id);
        // setParent_category_name(res.parent_name);
        
     }, []);

    /*
    box handler
    */
    const okDialogBoxEvent = async (e) =>{
       
        setShowCategoryPicker(false);
    }

    const cancelDialogBoxEvent = async (e) =>{
        setShowCategoryPicker(false);
    }

   /*
    box
   */


    const onCreate = async (e) =>{
        var payLoad = new FormData();

        if(category_image!=""){
            var block = category_image.split(";");
            // Get the content type of the image
            var contentType = block[0].split(":")[1];// In this case "image/gif"
            // get the real base64 content of the file
            var realData = block[1].split(",")[1];// In this case "R0lGODlhPQBEAPeoAJosM...."
            var blob = b64toBlob(realData, contentType);
            payLoad.append('image',blob,'dump.jpg');
        }

        payLoad.append('brand_name',brand_name);
        selectedCategoryValues.forEach(elm=>{
            payLoad.append('category_id[]',elm.id)
        });
        

        let res = await submitFormData(payLoad,_serviceName);
        console.log('rreess',res)
        if(res.statusCode==200){
            Swal.fire(
                'Good job!',
                'You clicked the button!',
                'success'
            ).then(f=>{
                document.location = _serviceName + '/' + res.response.id;
            });
        }
        else{
            console.log('res',res)
            ShowError("Please Check the following.",res.response);
        }
    }

    const showDialogBox = (e) =>{
        setShowCategoryPicker(true);
    }

    const onBack=e=>{
        document.location = _serviceName;
    }
  
    const onDeleteEvent=(e,_id)=>{
       // alert(_id)
        let tmp = selectedCategoryValues;
        let obj = selectedCategoryValues.find(ele => (ele.id==_id));
        var index = tmp.indexOf(obj);
        tmp.splice(index,1);
        setSelectedCategoryValue([...tmp])
    }
    
    let categoryList = selectedCategoryValues.map((x,i)=>{
        return <CategoryButton key={x.id} categoryid={x.id} caption={x.name} onDeleteEvent={onDeleteEvent} />
    });
    return (
        <DashboardLayout
        head={ _header}
        dialogBox={
           
            <MultiCategoryTreeView 
                title   ="Please Choose Category"
                show={showCategoryPicker}
                okDialogBoxEvent={okDialogBoxEvent}
                cancelDialogBoxEvent={cancelDialogBoxEvent}
                selectedValues={selectedCategoryValues}
                setSelectedValue={setSelectedCategoryValue}
            />
        }
        >
           
           <div className={styles.mainContainer}>
           
            <div className={styles.mainContainerHead}>
                <div className={styles.mainContainerHeadLeft}>
                    * Please careful, the fields with the star must be filled up.
                </div>
                <div className={styles.mainContainerHeadRight}>
                    <Btn 
                        caption="Back" 
                        btnType="btn-light" 
                        icon="chevron-circle-left"
                        clickEvent={onBack}
                    />
                </div>
            </div>
            <div className={styles.mainContainerBody}>
               
                <form className={`${styles.frm} ${styles.marginTop20px}`}>
                  
                    <div className={`${styles.row} ${styles.colCenterMiddle} ${styles.marginTop20px}`} >
                        <div className={styles.col50} >
                                <div className={`${styles.row} ${styles.upDown} ${styles.martinBottom20px}`} >
                                    <div className={`${styles.col100} ${styles.martinBottom10px}`}>
                                        <span >
                                            * Unit Name
                                        </span>
                                    </div>
                                    <div className={styles.col100} >
                                        <input 
                                            type="text"
                                            value={unit_name}
                                            placeholder="Unit Name"
                                            className={'formControl textbox'}
                                            name="unit_name"
                                            onChange={(e)=>{setUnitName(e.target.value)}}
                                        />
                                    </div>
                                </div>
                                <div className={`${styles.row} ${styles.upDown} ${styles.martinBottom20px}`} >
                                    <div className={`${styles.col100} ${styles.martinBottom10px}`}>
                                        <span >
                                            * Unit Symbol
                                        </span>
                                    </div>
                                    <div className={styles.col100} >
                                        <input 
                                            type="text"
                                            value={unit_symbol}
                                            placeholder="Unit Symbol"
                                            className={'formControl textbox'}
                                            name="unit_symbol"
                                            onChange={(e)=>{setUnitSymbol(e.target.value)}}
                                        />
                                    </div>
                                </div>
                                <div className={`${styles.row} ${styles.leftRight} ${styles.martinBottom20px}`}>
                                    
                                    <div className={styles.col100}>
                                        <div className={`${styles.row} ${styles.leftRight} ${styles.colCenterMiddle}`}>
                                            <div className={styles.col80}>
                                               <span>* Choose the related categories</span>
                                            </div>
                                            <div className={`${styles.col20} ${styles.martinLeft10px}`}>
                                                <Btn 
                                                        caption="Choose" 
                                                        btnType="btn-light" 
                                                        icon="clipboard-check"
                                                        clickEvent={showDialogBox}
                                                    />
                                                    
                                            </div>
                                        </div>
                                        
                                    </div>
                                </div>
                                <div className={`${styles.row} ${styles.leftRight} ${styles.martinBottom20px}`}>
                                    
                                    <div className={styles.col100}>
                                        <div className={styles.categoryListContainer}>
                                            {categoryList}
                                       </div>
                                       
                                    </div>
                                </div>
                               
                        </div>
                        
                        
                    </div>
                    <div className={`${styles.row} ${styles.upDown} ${styles.marginTop20px} ${styles.colCenterMiddle}`}>
                        
                            <Btn 
                                caption="Create" 
                                btnType="btn-primary" 
                                className="marginLeft20" 
                                icon="check"
                                clickEvent={onCreate}
                            />
                    </div>
                </form>

                
               
            </div>
           </div>
        </DashboardLayout>
    )
}