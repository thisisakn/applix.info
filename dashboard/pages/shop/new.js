import Link from 'next/link'
import React, { useEffect, useState, useRef } from "react";

// begin custom
import DashboardLayout from 'AdminDashboard/layouts/dashboard';

import CategoryScrollContainer from 'AdminDashboard/components/business/categoryscrollcontainer';
import BusinessInfo from 'AdminDashboard/components/business/businessinfo';
import BusinessMedia from 'AdminDashboard/components/business/businessmedia';
import BusinessBranch from 'AdminDashboard/components/business/businessbranch';
import BusinessPreview from 'AdminDashboard/components/business/businesspreview';


import Swal from 'sweetalert2';

import {submitFormData,b64toBlob} from 'AdminDashboard/functions/ajax';
import {ShowError} from 'AdminDashboard/functions/showerror';

import styles from 'AdminDashboard/styles/page.new';

import Btn from 'AdminDashboard/components/buttons/btn';


import {getCategoryTree,getCountryTree} from 'AdminDashboard/functions/ajax';
import { generateId } from "AdminDashboard/functions/id";
import {readURL} from 'AdminDashboard/functions/file';



// end custom

export async function getServerSideProps(context) {
    const query = context.query;
    return { props: { query } }
}

export default function Shop({ query }) {

    const _serviceName = "business";
    const _header = {
        "title":"Business : SetUp",
        "description" : "this is description",
        "pageName"  :   "Business : SetUp",
        "activeLink" : "shop"
    };

    // for tab header and container
    const [activeTab, setActiveTab] = useState(0);
    //business info
    const [business_name, setBusinessName] = useState("");
    const [business_name_validate, setBusinessNameValidate] = useState(true);
    
    const [business_vision, setBusinessVision] = useState("");

    const [business_information, setBusinessInformation] = useState("");
    const [business_information_validate, setBusinessInformationValidate] = useState(true);
    
    const [business_mission, setBusinessMission] = useState("");
    const [business_email, setBusinessEmail] = useState("");
    const [business_website, setBusinessWebsite] = useState("");
    const [business_facebook, setBusinessFacebook] = useState("");
    const [business_twitter, setBusinessTwitter] = useState("");

    
    //const logoImageContainer = useRef( null );

    const [business_profile_image, setBusinessProfileImage] = useState(null);
    const [business_profile_image_validate, setBusinessProfileImageValidate] = useState(true);
    const [business_cover_image, setBusinessCoverImage] = useState(null);
    const [business_cover_image_validate, setBusinessCoverImageValidate] = useState(true);

    // for business category
    const [categoryData, setCategoryData] = useState(null);
    const [selectedCategoryValues,setSelectedCategoryValue] = useState([]);

    const [countryData, setCountryData] = useState([]);

    // for business branches
    const [branches,setBranches] = useState([]);
    const [branchCount,setBranchCount] = useState(0);

    useEffect(async () => {
       //p[;']
       // console.log('news');
        let data = await loadData();
        setCategoryData(data);
        let countries = await loadCountryData();
       // console.log(countries)
        setCountryData(countries);

        let branch = branches;
        let obj = {
            "id":generateId(30),
            "name":"",
            "name_validate":true,
            "selected_country":0,
            "selected_country_text":"",
            "state_division":[],
            "selected_state_division":0,
            "selected_state_division_text":"",
            "isMain":false,
            "township":[],
            "township_validate":true,
            "selected_township":0,
            "selected_township_text":"",
            "address":""
        }
        branch.push(obj);
        setBranches([...branch]);
        setBranchCount(branch.length);

    }, []);

    /* BEGIN For Business Media*/
    const onLogoContainerClick=(e,imgFile)=>{
        imgFile.current.click();
    }
    const onCoverContainerClick=(e,imgFile)=>{
        imgFile.current.click();
    }
    const onLogoContainerChange=(e,imgFile,imgContainer)=>{
        const img = e.target.files[0];
      //  console.log('imgFile.current',imgFile.current)
      //  console.log('img',img);
        setBusinessProfileImageValidate(true);
        setBusinessProfileImage(img);
        readURL(imgFile.current,imgContainer.current);
    }
    const onCoverContainerChange=(e,imgFile,imgContainer)=>{
        const img = e.target.files[0];
        setBusinessCoverImageValidate(true);
        setBusinessCoverImage(img);
        readURL(imgFile.current,imgContainer.current);
    }
    /* END Business Media*/

    /* BEGIN For Branches */
    const onBranchNameInput =(e,elementID)=>{
        let obj = branches.find(ele => (ele.id==elementID));
        let tmp = branches;
        //console.log(branches);
        var index = branches.indexOf(obj);
        
        obj.name = e.target.value;
        obj.name_validate = true;
        tmp[index] = obj;
        setBranches([...tmp]);
    }

    const onAddressInput =(e,elementID)=>{
        let obj = branches.find(ele => (ele.id==elementID));
        let tmp = branches;
        //console.log(branches);
        var index = branches.indexOf(obj);
        
        obj.address = e.target.value;
        tmp[index] = obj;
        setBranches([...tmp]);
    }

    const OnCountryChange=(e,elementID)=>{
        let objCountry = countryData.find(ele => (ele.id==e.target.value));
       // console.log(objCountry)
        let objBranch = branches.find(ele => (ele.id==elementID));
        let tmp = branches;
        //console.log(branches);
        var index = branches.indexOf(objBranch);
        
        objBranch.selected_country = e.target.value;
        objBranch.selected_country_text = objCountry.name;
        objBranch.state_division =objCountry.state_division;

        tmp[index] = objBranch;
        setBranches([...tmp]);

    }

    const OnStateDivisionChange=(e,elementID)=>{
        // let objCountry = countryData.find(ele => (ele.id==e.target.value));
        // console.log(objCountry)
        let objBranch = branches.find(ele => (ele.id==elementID));
        let objState_Division = objBranch.state_division.find(ele =>(ele.id==e.target.value));

       // console.log('objState_Division',objState_Division)
        let tmp = branches;
        // //console.log(branches);
        var index = branches.indexOf(objBranch);
        
        objBranch.selected_state_division = e.target.value;
        objBranch.selected_state_division_text = objState_Division.name;
        objBranch.township =objState_Division.township;

        tmp[index] = objBranch;
        setBranches([...tmp]);

    }

    const OnTownshipChange=(e,elementID)=>{
        let objBranch = branches.find(ele => (ele.id==elementID));

        let tmp = branches;
        var index = branches.indexOf(objBranch);
        objBranch.selected_township = e.target.value;
        objBranch.township_validate = true;
        objBranch.selected_township_text = objBranch.township.find(ele=>(ele.id==e.target.value)).name ;
        tmp[index] = objBranch;
        setBranches([...tmp]);

    }
    /* END for Branches */


    const loadCountryData=async ()=>{
        return new Promise(async resolve=>{
            let result = await getCountryTree();
            resolve(result.data);
        });
    }

    const loadData=async ()=>{
        return new Promise(async resolve=>{
            let result = await getCategoryTree({"parent_id":0});
            resolve(result.data.children);
        });
    }

    
    /* BEGIN EVENTs */
    const onTabPreviewClick=()=>{
        setActiveTab(activeTab==0?0:activeTab-1)
    }

    const onTabNextClick=()=>{
        /*
        activeTab
        0 business info
        1 category
        2 media
        3 branches
        4 preview
        */
        const Validation={
            
            businessInfo:()=>{
                setBusinessNameValidate(business_name?true:false);
                setBusinessInformationValidate(business_information?true:false);
                return (business_name && business_information);
            },
            businessCategory:()=>{
                if(selectedCategoryValues.length==0){
                    Swal.fire(
                        'Category',
                        'Please choose at least one category or more.',
                        'warning'
                      )
                }
                return (selectedCategoryValues.length==0?false:true);
            },
            businessMedia:()=>{
                setBusinessProfileImageValidate(business_profile_image?true:false);
                setBusinessCoverImageValidate(business_cover_image?true:false);
                return (business_profile_image && business_cover_image);
            },
            businessBranch:()=>{
                let count = branches.length;
                console.log('count',count);
                if(count==0){
                    Swal.fire(
                        'Branch',
                        'Please create at least one branch.',
                        'warning'
                      )
                    return false;
                }
                else{
                    let lastBranch = branches[count-1];
                    lastBranch.name_validate = (lastBranch.name==""?false:true);
                    lastBranch.township_validate = (lastBranch.selected_township==0?false:true);
                    branches[count-1] = lastBranch;

                    setBranches([...branches]);

                    return (lastBranch.name && lastBranch.township && lastBranch.selected_township)
                }
               // return false;
            },
        }
        let isValidate = true;
        switch(activeTab){
            case 0:
                isValidate = Validation.businessInfo();
                break;
            case 1:
                isValidate = Validation.businessCategory();
                break;
            case 2:
                isValidate = Validation.businessMedia();
                break;
            case 3:
                isValidate = Validation.businessBranch();
                break;

       }
       
        if(isValidate){
            setActiveTab(activeTab<5?activeTab+1:4);
        }
        console.log(activeTab)
    }

    const onRemoveBranch=(e,_id)=>{
        alert(_id);
    }    

    const onCreate= async (e) =>{
        var payLoad = new FormData();
        console.log('branches',branches)
        payLoad.append('name',business_name);
        payLoad.append('information',business_information);
        payLoad.append('email',business_email);
        payLoad.append('profile_image',business_profile_image);
        payLoad.append('cover_image',business_cover_image);
        payLoad.append('website',business_website);
        payLoad.append('facebook',business_facebook);
        payLoad.append('twitter',business_twitter);
        payLoad.append('vision',business_vision);
        payLoad.append('mission',business_mission);
        selectedCategoryValues.forEach(elm=>{
            payLoad.append('category_id[]',elm.id)
        });
        branches.forEach(elm=>{
            console.log('branch d',elm);
            payLoad.append('branch[]',
                `{
                "name":"${elm.name}",
                "isMain":${elm.isMain},
                "township_id":"${elm.selected_township}",
                "address":"${elm.address}"
                }`
            );
        });

        let res = await submitFormData(payLoad,_serviceName);
       
        if(res.statusCode==200){
            Swal.fire(
                'Good job!',
                'You clicked the button!',
                'success'
            ).then(f=>{
                document.location = 'shop/' + res.response.id;
            });
        }
        else{
          //  console.log('res',res)
            ShowError("Please Check the following.",res.response);
        }
    }
    /* END EVENTS */

    if(categoryData==null){
        return (
            <DashboardLayout
            head={ _header}
            
            >
                Loading...
            </DashboardLayout>
            );
    }
    
    const _tab = [
        {"name":"Business Info","component":
            <BusinessInfo
                business_name={business_name}
                setBusinessName={setBusinessName}
                business_name_validate={business_name_validate}
                setBusinessNameValidate={setBusinessNameValidate}

                business_information={business_information}
                setBusinessInformation={setBusinessInformation}
                business_information_validate={business_information_validate}
                setBusinessInformationValidate={setBusinessInformationValidate}

                business_vision={business_vision}
                setBusinessVision={setBusinessVision}

                business_mission={business_mission}
                setBusinessMission={setBusinessMission}

                business_email={business_email}
                setBusinessEmail={setBusinessEmail}

                business_website={business_website}
                setBusinessWebsite={setBusinessWebsite}

                business_facebook={business_facebook}
                setBusinessFacebook={setBusinessFacebook}

                business_twitter={business_twitter}
                setBusinessTwitter={setBusinessTwitter}

                css={styles}
            />
        },

        {"name":"Category","component":
            <CategoryScrollContainer  
                css={styles}
                selectedCategoryValues={selectedCategoryValues}
                setSelectedCategoryValue={setSelectedCategoryValue}
                categoryData={categoryData}
            />
        },

        {"name":"Media","component":
            <BusinessMedia

                key="businessmedia"

                business_profile_image={business_profile_image}
                setBusinessProfileImage={setBusinessProfileImage}

                business_profile_image_validate={business_profile_image_validate}
                setBusinessProfileImageValidate={setBusinessProfileImageValidate}

                business_cover_image={business_cover_image}
                setBusinessCoverImage={setBusinessCoverImage}

                business_cover_image_validate={business_cover_image_validate}
                setBusinessCoverImageValidate={setBusinessCoverImageValidate}

                
                onLogoContainerClick={onLogoContainerClick}
                onLogoContainerChange={onLogoContainerChange}

                onCoverContainerClick={onCoverContainerClick}
                onCoverContainerChange={onCoverContainerChange}

                

            />
        },

        {"name":"Branches","component":
            <BusinessBranch 
                branches={branches}
                setBranches={setBranches}
                branchCount={branchCount}
                setBranchCount={setBranchCount}
                onBranchNameInput={onBranchNameInput}
                onAddressInput={onAddressInput}
                onRemoveBranch={onRemoveBranch}

                countryData={countryData}
                OnCountryChange={OnCountryChange}
                OnStateDivisionChange={OnStateDivisionChange}
                OnTownshipChange={OnTownshipChange}
            />
        },

        {"name":"Preview","component":
            <BusinessPreview 

            business_name={business_name}
            business_vision={business_vision}
            business_information={business_information}
            business_mission={business_mission}

            business_email={business_email}
            business_website={business_website}
            business_facebook={business_facebook}
            business_twitter={business_twitter}

            business_profile_image={business_profile_image}
            business_cover_image={business_cover_image}

            selectedCategoryValues={selectedCategoryValues}
            branches={branches}

            />
        }
    ];
    
    //console.log('categoryData x',categoryData)

    let tabHeaders = _tab.map((element,index)=>{
        return (
            <div 
                key={"div"+element.name+"-"+index} 
                className={`${styles.tabContainerCollection} ${index==activeTab?styles.tabActiveTitle:(index<activeTab?styles.tabOverTitle:null)}`}
            >
                <div className={`${styles.tabTitle} `}>{element.name}</div>
                {_tab.length-1!=index? <i className={`fas fa-chevron-right ${index<activeTab?styles.tabOverTitle:styles.tabNormalTitle}`}></i> : null}
            </div>
        )
    });
    
    return (
        <DashboardLayout
        head={ _header}
       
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
                        clickEvent={e=>{document.location = _serviceName;}}
                    />
                </div>
            </div>

            <div className={styles.mainContainerBody}>
               
                <div className={styles.tabContainer}>
                    <div className={styles.tabContainerHeader}>
                        {tabHeaders}
                    </div>
                    <div className={styles.tabContainerBody}>
                        {_tab[activeTab].component}
                    </div>
                    <div className={styles.tabContainerFooter}>
                        {
                            (activeTab!=0?
                                    <div style={{float:'right',marginRight:5}}>
                                        <Btn 
                                            caption="Previous" 
                                            btnType="btn-light" 
                                            icon="chevron-circle-left"
                                            clickEvent={onTabPreviewClick}
                                        />
                                    </div>
                                :
                                null
                            )
                        }

                        {
                            ((activeTab!=4 && activeTab!=3)?
                                <div style={{float:'right',marginRight:5}}>
                                    <Btn 
                                        caption="Next" 
                                        btnType="btn-light" 
                                        iconRight={true}
                                        icon="chevron-circle-right"
                                        clickEvent={onTabNextClick}
                                    />
                                </div>
                                :
                               null
                            )
                        }
                        {
                            ((activeTab==3)?
                                <div style={{float:'right',marginRight:5}}>
                                    <Btn 
                                        caption="Preview" 
                                        btnType="btn-light" 
                                        iconRight={true}
                                        icon="laptop"
                                        clickEvent={onTabNextClick}
                                    />
                                </div>
                                :
                               null
                            )
                        }
                         
                        {
                            (activeTab==4?
                                <div style={{float:'right',marginRight:5}}>
                                    <Btn 
                                        caption="Create" 
                                        btnType="btn-primary" 
                                        icon="pen"
                                        clickEvent={onCreate}
                                    />
                                </div>
                                :
                                null
                            )
                        }
                        
                                  
                    </div>
                </div>
                
               
            </div>
           </div>
        </DashboardLayout>
    )
}