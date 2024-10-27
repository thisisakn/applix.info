import Link from 'next/link'
import React, { useEffect, useState } from "react";

// begin custom
import DashboardLayout from 'AdminDashboard/layouts/dashboard';

import SearchBox from 'AdminDashboard/components/searchbox/search';
import OrderByBox from 'AdminDashboard/components/orderbybox/orderbybox';
import Pagination from 'AdminDashboard/components/pagination/paginate';

import {getData,deleteData} from 'AdminDashboard/functions/ajax';

import styles from 'AdminDashboard/styles/page.list';

// end custom

export async function getServerSideProps(context) {
    const query = context.query;
    return { props: { query } }
}

export default function Page({ query }) {

    const _serviceName = "country"; 

    const _header = {
        "title":"Country List",
        "description" : "this is description",
        "pageName"  :   "Country : List",
        "activeLink" : "country"
    };

    const _orderBy = [
        {"value":1, "name":"Country ID"},
        {"value":2, "name":"Country name"},
        {"value":3, "name":"Alpha2 Code"},
        {"value":4, "name":"Alpha3 Code"},
        {"value":5, "name":"number Code"}
    ];

    const [data, setData] = useState(null);

    const [state, setState] = React.useState({
        orderBy   : 1,
        orderType : "desc",
        txtsearch : "",
        page_at   : 1
    });



    function handleChange(e) {
        if (e.target.files) {
            setState({ ...state, [e.target.name]: e.target.files[0] });
        } else {
            setState({ ...state, [e.target.name]: e.target.value });
        }
    }

    const onDeleteClick = async(e,i)=>{
        e.preventDefault();

        let _parameters = {
            id          :   i,
            page_at     :   state.page_at,
            orderBy     :   state.orderBy,
            orderType   :   state.orderType,
            search      :   state.txtsearch
        };
        console.log(_parameters);
        let response = await deleteData(_parameters,_serviceName);
        let data = await getData(_parameters,_serviceName);
        setData(data)
    }
    const onPaginateClick = async (e,i)=>{
        e.preventDefault();

        setState({
            "page_at":i,
        });
        let _parameters = {
            page_at     :   i,
            orderBy     :   state.orderBy,
            orderType   :   state.orderType,
            search      :   state.txtsearch
        };
        

        let data = await getData(_parameters,_serviceName);
        setData(data)
    }

    const onSearchClick = async(e)=>{
        e.preventDefault();
        let _parameters = {
            page_at     :   1,
            orderBy     :   state.orderBy,
            orderType   :   state.orderType
        };
        if(state.txtsearch != undefined){
            _parameters.search = state.txtsearch
        }
        let data = await getData(_parameters,_serviceName);
        setData(data)
    }

    
    useEffect(async () => {
        let _pageAt = query.page_at;
        _pageAt = parseInt(_pageAt);
        _pageAt = !isNaN(_pageAt)?_pageAt:1;
        setState({
            orderBy   : 1,
            orderType : "desc",
            txtsearch : "",
            page_at   : 1
        });

        let _parameters = {
            page_at     :_pageAt,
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
                <td>{x.id}</td>
                <td>&nbsp;&nbsp;{x.name}</td>
                <td>&nbsp;&nbsp;{x.alpha2Code}</td>
                <td>&nbsp;&nbsp;{x.alpha3Code}</td>
                <td>&nbsp;&nbsp;{x.numberCode}</td>
                <td 
                    style={{padding:5,width:100}}
                >
                    <Link href={`/category/${x.id}`}>
                        <a className={`btn btn-info`}>Detail</a>
                    </Link>
                    <span 
                        className={`btn btn-danger`} 
                        style={{marginLeft:20}}
                        onClick={(e)=>onDeleteClick(e,x.id)}
                    >
                        Delete
                    </span>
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
                        onChange={handleChange}
                    />

                    <SearchBox 
                        onChange={handleChange}
                        onSearchClick={onSearchClick}
                    />

                </div>
                <div className={styles.mainContainerHeadRight}>
                    <Link href="/category/new">
                        <a className={`btn btn-primary`}>
                            New
                        </a>
                    </Link>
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
                        <th style={{width:'10%'}}>#ID</th>
                        <th style={{width:'20%'}}>Country Name</th>
                        <th style={{width:'20%'}}>Alpha2 Code</th>
                        <th style={{width:'20%'}}>Alpha3 Code</th>
                        <th style={{width:'20%'}}>Number Code</th>
                        <th style={{width:'10%'}}>Action </th>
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