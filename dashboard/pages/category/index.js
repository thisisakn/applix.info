import React, { useEffect, useState } from "react";
import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

import Swal from 'sweetalert2';

import {getData,deleteData} from 'AdminDashboard/functions/ajax';
// begin custom
import DashboardLayout from 'AdminDashboard/layouts/dashboard';

import SearchBox from 'AdminDashboard/components/searchbox/search';
import OrderByBox from 'AdminDashboard/components/orderbybox/orderbybox';
import Pagination from 'AdminDashboard/components/pagination/paginate';
import Btn from 'AdminDashboard/components/buttons/btn';

import styles from 'AdminDashboard/styles/page.list';

// end custom

export async function getServerSideProps(context) {
    const query = context.query;
    return { props: { query } }
}

export default function Category({ query }) {
    const _activeLink = "category";
    const _serviceName = "admin/category"; 

    const _header = {
        "title":"Category List",
        "description" : "this is description",
        "pageName"  :   "Category : List",
        "activeLink" : "category"
    };

    const _orderBy = [
        {"value":1, "name":"Category ID"},
        {"value":2, "name":"Category Name"},
        {"value":3,"name":"Parent Category ID"},
        {"value":4,"name":"Parent Category Name"},
    ];

    const [showLoadingBox,setShowLoadingBox] = useState(false);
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

    
    useEffect(() => {

      async function FetchData(){
        let _parameters = {
          page_at     : __pageAt,
          orderBy     :   1,
          orderType   :   'desc',
          search      :   ''
        }
        let data = await getData(_parameters,_serviceName);
        setData(data)
      }
      FetchData();
        
    }, []);

   
    //categoryList = data.data;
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

    let paginate = data.paginate;
    let categoryList = data.data;
    let categoryRow = categoryList.map((x,i)=>{
        return(
            <tr key={"keytr"+i}>
                <td style={{width:"7%"}}>{x.id}</td>
                <td style={{width:"10%"}}>&nbsp;&nbsp;<img 
                  src={publicRuntimeConfig.NEXT_PUBLIC_ImageDomain+x.image+'-100'+x.file_extenstion} 
                  width={50}
                  height={50}
                  alt={x.name}
                  /></td>
                <td style={{width:"20%"}}>&nbsp;&nbsp;{x.name}</td>
                <td style={{textAlign:'center',width:150}}> 0</td>
                <td style={{textAlign:'center',width:100}}> {x.parent_id}</td>
                <td style={{width:"20%"}}>&nbsp;&nbsp;{x.parent_name}</td>
                <td style={{padding:5,width:'10%'}}>
                   

                    <div style={{marginBottom:5}}>
                            <Btn 
                                caption="Detail" 
                                btnType="btn-secondary" 
                                icon="info-circle"
                                clickEvent={(e)=>{
                                    document.location=  `/category/${x.id}`;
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
        hello={"category"}
        showLoadingBox={showLoadingBox}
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
                            document.location=  `/category/new`;
                        }}
                    />
                </div>
            </div>
            <div className={styles.mainContainerBody}>
                <Pagination 
                    paginate={paginate} 
                    styles={styles} 
                    root={"/category/"} 
                    page_at={paginate.page_at} 
                    clickEvent={onPaginateClick}
                />

                <table className={styles.tblListing}>
                   <thead>
                    <tr>
                        <th>#ID</th>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Sub Category Count</th>
                        <th>Parent ID</th>
                        <th>Parent Name</th>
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