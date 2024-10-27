import styles from 'AdminDashboard/styles/components/buttons';

export default function Btn({ ...props }) {
    let icon = <i className={"fas fa-"+props.icon} style={{fontSize:12}}></i>
    return(
        <div 
            className={`${props.icon?(props.iconRight?styles.mainContainerWithIconRight:styles.mainContainerWithIcon):styles.mainContainer} ${styles[props.btnType]} ${styles[props.className]}`}
            onClick={props.clickEvent}
        >
           {props.icon?icon:null} <label style={{paddingLeft:props.icon?10:0}}>{""+props.caption}</label>
        </div>
    );
}

export const CategoryButton=({ ...props }) =>{
    
    return(
        <div 
           className={styles.categoryContainer}
        >
            <div 
            className={styles.categoryContainerLeft}
            >
                <label>{props.caption}</label>
            </div>
            <div 
            className={styles.categoryContainerRight}
            onClick={e=>props.onDeleteEvent(e,props.categoryid)}
            >
                <i className={"fas fa-eraser"} style={{fontSize:12,color:'red'}}></i>
            </div>
           
           
        </div>
    );
}
