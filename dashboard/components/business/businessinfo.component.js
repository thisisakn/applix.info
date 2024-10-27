import styles from 'AdminDashboard/styles/components/business/businessinformation';

export default function BusinessInfo({...props}){
    return(
        <div className={styles.mainContainer}>
            <div className={styles.mainContainerInner}>
                <div className={styles.row}>
                    <div className={styles.col}>
                        <div className={`${styles.cellLabel} ${props.business_name_validate?null:'textError'}`}>
                            * Business Name
                        </div>
                        <div className={styles.cellInput}>
                            <input 
                                type="text"
                                value={props.business_name}
                                placeholder="Business Name"
                                className={`formControl textbox ${styles.marginTop10px} ${props.business_name_validate?null:'inputError'}`}
                                name="business_name"
                                onChange={(e)=>{
                                        props.setBusinessName(e.target.value);
                                        props.setBusinessNameValidate(true);
                                    }
                                }
                            />
                        </div>
                    </div>
                    <div className={styles.col}>
                    <div className={`${styles.cellLabel} ${props.business_information_validate?null:'textError'}`}>
                            * Business Information
                        </div>
                        <div className={styles.cellInput}>
                            <input 
                                type="text"
                                value={props.business_information}
                                placeholder="Business Information"
                                className={`formControl textbox ${styles.marginTop10px} ${props.business_information_validate?null:'inputError'}`}
                                name="business_name"
                                onChange={(e)=>{
                                        props.setBusinessInformation(e.target.value);
                                        props.setBusinessInformationValidate(true);
                                    }
                                }
                            />
                        </div>
                    </div>
                </div>

                <div className={styles.row}>
                    <div className={styles.col}>
                        <div className={styles.cellLabel}>
                        &nbsp;&nbsp;eMail
                        </div>
                        <div className={styles.cellInput}>
                            <input 
                                type="email"
                                value={props.business_email}
                                placeholder="Business eMail"
                                className={`formControl textbox ${styles.marginTop10px}`}
                                name="business_name"
                                onChange={(e)=>{props.setBusinessEmail(e.target.value)}}
                            />
                        </div>
                    </div>
                    <div className={styles.col}>
                        <div className={styles.cellLabel}>
                        &nbsp;&nbsp;Website
                        </div>
                        <div className={styles.cellInput}>
                            <input 
                                type="text"
                                value={props.business_website}
                                placeholder="Business Website"
                                className={`formControl textbox ${styles.marginTop10px}`}
                                name="business_name"
                                onChange={(e)=>{props.setBusinessWebsite(e.target.value)}}
                            />
                        </div>
                    </div>
                </div>

                
                <div className={styles.row}>
                    <div className={styles.col}>
                        <div className={styles.cellLabel}>
                            Facebook Page Link
                        </div>
                        <div className={styles.cellInput}>
                            <input 
                                type="text"
                                value={props.business_facebook}
                                placeholder="Business facebook"
                                className={`formControl textbox ${styles.marginTop10px}`}
                                name="business_name"
                                onChange={(e)=>{props.setBusinessFacebook(e.target.value)}}
                            />
                        </div>
                    </div>
                    <div className={styles.col}>
                        <div className={styles.cellLabel}>
                            Twitter Link
                        </div>
                        <div className={styles.cellInput}>
                            <input 
                                type="text"
                                value={props.business_twitter}
                                placeholder="Business Twitter"
                                className={`formControl textbox ${styles.marginTop10px}`}
                                name="business_twitter"
                                onChange={(e)=>{props.setBusinessTwitter(e.target.value)}}
                            />
                        </div>
                    </div>
                </div>

                <div className={styles.row}>
                    <div className={styles.col}>
                        <div className={styles.cellLabel}>
                            Vision
                        </div>
                        <div className={styles.cellInput}>
                            <input 
                                type="text"
                                value={props.business_vision}
                                placeholder="Business Vision"
                                className={`formControl textbox ${styles.marginTop10px}`}
                                onChange={(e)=>{props.setBusinessVision(e.target.value)}}
                            />
                        </div>
                    </div>
                    <div className={styles.col}>
                        <div className={styles.cellLabel}>
                            Mission
                        </div>
                        <div className={styles.cellInput}>
                            <input 
                                type="text"
                                value={props.business_mission}
                                placeholder="Business Mission"
                                className={`formControl textbox ${styles.marginTop10px}`}
                                name="business_name"
                                onChange={(e)=>{props.setBusinessMission(e.target.value)}}
                            />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}