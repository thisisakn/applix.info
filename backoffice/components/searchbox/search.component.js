import React, { useEffect, useState } from "react";



const styles = {
    container:{
        backgroundColor:"var(--theme)",
        borderRadius:5,
        marginLeft:20
    },
    textbox:{
        border:'1px solid var(--theme)',
        borderRadius:5,
        padding:5,
        width:300,
    },
    btn:{
        borderTopRightRadius:5,
        borderBottomRightRadius:5,
        padding:5,
        paddingRight:10,
        paddingLeft:10,
        cursor:'pointer',
        color:'#ffffff'
    }
}

export default function SearchBox({ ...props }) {

    return(
        <div style={Object.assign(styles.container,props.styles)}>
            <input 
                type="text" 
                value={props.searchWord||""}
                style={styles.textbox}
                placeholder="Search..."
                name="txtsearch"
                onChange={props.onChange}
            />
            <span style={styles.btn} onClick={(e)=>props.onSearchClick(e)}>
               <i className="fas fa-search" style={{fontSize:12}} /> Search
            </span>

        </div>
    );
}