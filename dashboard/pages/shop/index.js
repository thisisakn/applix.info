import Link from 'next/link'
import React, { useEffect, useState } from "react";
import Swal from 'sweetalert2';
import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

// begin custom
import DashboardLayout from 'AdminDashboard/layouts/dashboard';

import SearchBox from 'AdminDashboard/components/searchbox/search';
import OrderByBox from 'AdminDashboard/components/orderbybox/orderbybox';
import Pagination from 'AdminDashboard/components/pagination/paginate';
import Btn from 'AdminDashboard/components/buttons/btn';

import {getData,deleteData} from 'AdminDashboard/functions/ajax';
import {dateFormat} from 'AdminDashboard/functions/dateformat';

import styles from 'AdminDashboard/styles/page.list';


// end custom

export async function getServerSideProps(context) {
    const query = context.query;
    return { props: { query } }
}

export default function Category({ query }) {

    const _serviceName = "business"; 

    const _header = {
        "title":"Business List",
        "description" : "this is description",
        "pageName"  :   "Shop : List",
        "activeLink" : "shop"
    };

    const _orderBy = [
        {"value":1, "name":"Business ID"},
        {"value":2, "name":"Business Name"},
        {"value":3, "name":"email"}
    ];

    const [data, setData] = useState(null);
    const[__searchWord,setSearchWord] = useState("");
    const[__orderBy,setOrderBy] = useState(1);
    const[__orderType,setOrderType] = useState("desc");
    const[__pageAt,setPageAt] = useState(1);
    
    const onDeleteClick = async(e,i)=>{
        e.preventDefault();

        Swal.fire({
            title: 'Are you sure?',
            icon: 'question',
            text: "You won't be able to revert this after deleted!",
            color:'red',
            showDenyButton: true,
            confirmButtonText: 'Cancel',
            confirmButtonColor:'#8FACBB',
            denyButtonText: `Yes, Delete!`,
        }).then(async (result) => {
            /* Read more about isConfirmed, isDenied below */
            if (result.isDenied) {
                let _parameters = {
                    id          :   i,
                    page_at     :   __pageAt,
                    orderBy     :   __orderBy,
                    orderType   :   __orderType,
                    search      :   __searchWord
                };
                console.log(_parameters);
                let response = await deleteData(_parameters,_serviceName);
                let data = await getData(_parameters,_serviceName);
                setData(data)
            }
        })
    }
    const onPaginateClick = async (e,i)=>{
        e.preventDefault();

        setPageAt(i);
        let _parameters = {
            page_at     :   i,
            orderBy     :   __orderBy,
            orderType   :   __orderType,
            search      :   __searchWord
        };
        

        let data = await getData(_parameters,_serviceName);
        setData(data)
    }

    const onSearchClick = async(e)=>{
        e.preventDefault();
        setPageAt(1);
        let _parameters = {
            page_at     :   1,
            orderBy     :   __orderBy,
            orderType   :   __orderType,
            search      :   __searchWord
        };
       
        let data = await getData(_parameters,_serviceName);
        setData(data)
    }

    
    useEffect(async () => {

        let _parameters = {
            page_at     : __pageAt,
            orderBy     :   1,
            orderType   :   'desc'
        }
        let data = await getData(_parameters,_serviceName);
        setData(data)
    }, []);

   
    //categoryList = data.data;
    if (!data) return(
        <DashboardLayout
        head={
            _header
        }
        >
            Loading...
        </DashboardLayout>
    );

    let paginate = data.pagination;
    let categoryList = data.data;
    let categoryRow = categoryList.map((x,i)=>{
        return(
            <tr key={"keytr"+i}>
                <td style={{width:"5%"}}>{x.id}</td>
                <td style={{width:"10%",textAlign:'center'}}>&nbsp;&nbsp;<img src={publicRuntimeConfig.NEXT_PUBLIC_ImageDomain+"business/profile/small/"+x.profile_image} /></td>
                <td style={{width:"15%"}}>&nbsp;&nbsp;{x.name}</td>
                <td style={{width:"15%"}}>&nbsp;&nbsp;{x.email}</td>
                <td style={{width:"20%"}}>&nbsp;&nbsp;{x.categories.map((x)=>{return x.name}).join(', ')}</td>
                <td style={{width:"12.5%",textAlign:'center'}}>&nbsp;&nbsp;{dateFormat(x.created_at,"yyyy-M-d h:mm: TT")}</td>
                <td style={{width:"12.5%",textAlign:'center'}}>&nbsp;&nbsp;{dateFormat(x.updated_at,"yyyy-M-d h:mm: TT")}</td>
                <td style={{padding:5,width:'10%'}}>
                   

                    <div style={{marginBottom:5}}>
                            <Btn 
                                caption="Detail" 
                                btnType="btn-secondary" 
                                icon="info-circle"
                                clickEvent={(e)=>{
                                    document.location=  `/shop/${x.id}`;
                                }}
                            />
                        </div>
                        <div>
                        <Btn 
                            caption="Delete" 
                            btnType="btn-danger" 
                            icon="times-circle"
                            clickEvent={(e)=>onDeleteClick(e,x.id)}
                        />
                        </div>
                </td>
            </tr>
        );
    });

    return (
        <DashboardLayout
        head={ _header}
        >
           <div className={styles.mainContainer}>
            <div className={styles.mainContainerHead}>
                <div className={styles.mainContainerHeadLeft}>
                    
                    <OrderByBox 
                        orderby={
                            _orderBy
                        } 
                        onOrderByChange={(e)=>{setOrderBy(e.target.value)}}
                        onOrderTypeChange={(e)=>{setOrderType(e.target.value)}}
                    />

                    <SearchBox 
                        
                        onChange={(e)=>{setSearchWord(e.target.value)}}

                        onSearchClick={onSearchClick}
                        searchWord={__searchWord||""}
                    />

                </div>
                <div className={styles.mainContainerHeadRight}>
                <Btn 
                        caption="New" 
                        btnType="btn-primary" 
                        icon="plus-circle"
                        clickEvent={(e)=>{
                            document.location=  `/shop/new`;
                        }}
                    />
                </div>
            </div>
            <div className={styles.mainContainerBody}>
                <Pagination 
                    paginate={paginate} 
                    styles={styles} 
                    root={"/brand/"} 
                    page_at={paginate.page_at} 
                    clickEvent={onPaginateClick}
                />

                <table className={styles.tblListing}>
                   <thead>
                    <tr>
                        <th>#ID</th>
                        <th>Profile Image</th>
                        <th>Name</th>
                        <th>e-Mail</th>
                        <th>Categories</th>
                        <th>Created At</th>
                        <th >Updated At </th>
                        <th >Action </th>
                    </tr>
                   </thead>
                   <tbody>
                    {categoryRow}
                   </tbody>
                </table>
               
            </div>
           </div>
        </DashboardLayout>
    )
}