import React, { useEffect, useRef, useState } from "react";

import Btn,{CategoryButton} from 'AdminDashboard/components/buttons/btn';
import CountryPicker from "AdminDashboard/components/pickers/countrypicker";

import { generateId } from "AdminDashboard/functions/id";

import styles from 'AdminDashboard/styles/components/business/businessbranch';



export default function BusinessBranch({...props}){
    
    const branchListContainer = useRef( null );

    //on branchcount updated
  

    useEffect(() => {
        branchListContainer.current.scroll({
            top: 0,
            left:20000,
            behavior:'smooth'
        });
    }, [props.branchCount]);

   

    const onAddBranch=()=>{
        let branches = props.branches;
        console.log('branches',branches)
        let count = branches.length;
        let isValidate = true;
        
        if(count!=0){

            let objBranch = branches[count-1];
            console.log('objBranch',objBranch)
            if(objBranch.name.trim()==""){
                objBranch.name_validate = false;
                isValidate = false;
            }

            if(objBranch.township == 0){
                objBranch.township_validate = false;
                isValidate = false;
            }

            if(isValidate == false){
                branches[count-1] = objBranch;
                props.setBranches([...branches]);
            }
            
        }
        else{
            isValidate = true;
        }

        if(isValidate){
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
            branches.push(obj);
            props.setBranches([...branches]);
            props.setBranchCount(branches.length);

        }
        
    }
    
  
   

    let branchList = props.branches.map(element=>{

        let countryOptions = props.countryData.map(item=>{
            if(item.id==element.selected_country){
                return <option key={"b"+element.id+"country_option"+item.id} value={item.id}   >{item.name}</option>
            }
            else{
                return <option key={"b"+item.id+"country_option"+item.id} value={item.id}  >{item.name}</option>
            }
            
        });

        let stateOptions = element.state_division.map(item=>{
            if(item.id==element.selected_state_division){
                return <option key={"b"+element.id+"state_division_option"+item.id} value={item.id}  >{item.name}</option>
            }
            else{
                return <option key={"b"+element.id+"state_division_option"+item.id} value={item.id}  >{item.name}</option>
            }
            
        });
        let townshipOptions = element.township.map(item=>{
            if(item.id==element.selected_township){
                return <option key={"b"+element.id+"township_option"+item.id} value={item.id} >{item.name}</option>
            }
            else{
                return <option key={"b"+element.id+"township_option"+item.id} value={item.id}  >{item.name}</option>
            }
            
        });
        return (
            <div key={element.id} className={styles.branchContainer}>
                <input 
                    type='hidden'
                    value={props.elementID}
                />

                

                <div 
                    className={`${styles.header}`}
                >
                    <label className={styles.caption}>Branch Information</label>
                    
                </div>

                <div className={`${styles.col90} ${styles.upDown} ${styles.marginTop10px}`}>
                    
                    <div className={`${styles.col100} ${styles.flexContainerColCenterCenter} ${styles.leftRight} ${styles.marginTop10px}`}>
                        <div className={`${styles.col30} ${element.name_validate?null:'textError'}`}>
                            * Branch Name
                        </div>
                        <div className={`${styles.col70} ${styles.marginLeft20px} ${styles.leftRight}`}>
                            <input 
                                type="text"
                                value={element.name}
                                placeholder="Branch Name"
                                className={`${styles.formControl} ${element.name_validate?null:'inputError'}`}
                                name="branch_name[]"
                                onChange={(e)=>{props.onBranchNameInput(e,element.id)}}
                            />
                        </div>
                    </div>
                </div>

                <div className={`${styles.col90} ${styles.upDown} ${styles.marginTop10px}`}>
                    
                    <div className={`${styles.col100} ${styles.flexContainerColCenterCenter} ${styles.leftRight} ${styles.marginTop10px}`}>
                        <div className={styles.col30}>
                            * Country
                        </div>
                        <div className={`${styles.col70} ${styles.marginLeft20px} ${styles.leftRight}`}>
                            <select
                                className={styles.formControl}
                                onChange={(e)=>{props.OnCountryChange(e,element.id)}}
                                defaultValue={element.selected_country}
                            >
                                {countryOptions}
                            </select>
                        </div>
                    </div>
                </div>

                <div className={`${styles.col90} ${styles.upDown} ${styles.marginTop10px}`}>
                    
                    <div className={`${styles.col100} ${styles.flexContainerColCenterCenter} ${styles.leftRight} ${styles.marginTop10px}`}>
                        <div className={styles.col30}>
                            * State & Division
                        </div>
                        <div className={`${styles.col70} ${styles.marginLeft20px} ${styles.leftRight}`}>
                            <select
                                className={styles.formControl}
                                onChange={(e)=>{props.OnStateDivisionChange(e,element.id)}}
                                defaultValue={element.selected_state_division}
                            >
                                {stateOptions}
                            </select>
                        </div>
                    </div>
                </div>

                <div className={`${styles.col90} ${styles.upDown} ${styles.marginTop10px}`}>
                    
                    <div className={`${styles.col100} ${styles.flexContainerColCenterCenter} ${styles.leftRight} ${styles.marginTop10px}`}>
                        <div className={`${styles.col30} ${element.township_validate?null:'textError'}`}>
                            * Township
                        </div>
                        <div className={`${styles.col70} ${styles.marginLeft20px} ${styles.leftRight}`}>
                            <select
                                className={`${styles.formControl} ${element.township_validate?null:'inputError'}`}
                                onChange={(e)=>{props.OnTownshipChange(e,element.id)}}
                                defaultValue={element.selected_township}
                            >
                                {townshipOptions}
                            </select>
                        </div>
                    </div>
                </div>

                <div className={`${styles.col90} ${styles.upDown} ${styles.marginTop10px}`}>
                    <label >* Address</label>
                    <textarea 
                        type="text"
                        value={element.address}
                        placeholder="Address..."
                        className={`${styles.formControl} ${styles.marginTop10px}`}
                        onChange={(e)=>{props.onAddressInput(e,element.id)}}
                    />
                </div>
                <div className={`${styles.col90} ${styles.flexContainerColCenterRight} ${styles.marginTop20px}`}>
                    <Btn 
                        caption="Remove" 
                        btnType="btn-danger" 
                        icon="trash-alt"
                        clickEvent={(e)=>{props.onRemoveBranch(e,element.id);}}
                    />
                </div>



            </div>
        );
    });

    return(
        <div className={styles.mainContainer}>
            <div 
                className={styles.branchListContainer}
                ref={branchListContainer}
            >
                {branchList}
            </div>
            <div 
                className={styles.addBranchContainer}
            >
                <div 
                    className={styles.addBranch}
                    onClick={onAddBranch}
                >
                    
                    <i className="fas fa-plus-circle" style={{fontSize:40}}/>
                    <label style={{marginTop:20}}>Add More Branch</label>
                </div>
            </div>
        </div>
    );
}