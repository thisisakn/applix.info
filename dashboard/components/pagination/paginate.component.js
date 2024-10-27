import styles from 'AdminDashboard/styles/component.pagination';

export default function Pagination({...props }) {
    let paginate = props.paginate;
    
    let tmpHtml = [];
    
    
    tmpHtml = [];
    let currentPage = paginate.page_at;
    let startPage = 1;
    if(paginate.totalPage<5){
        startPage = 1;
    }
    else{
        if(currentPage>2){
            if(paginate.totalPage-currentPage<2 && paginate.totalPage>5){
                startPage = (paginate.totalPage-4);
            }
            else{
                startPage = currentPage-2;
            }
            
        }
    }
    
    for(let i = startPage; i<startPage+5; i++ ){
        if(i<=paginate.totalPage){
        //tmpHtml += `<a class="page-link `+(paginate.page_at==i?"aActive":"")+`" tag="`+i+`" href="${_root+"?page_at="+i}" >`+i+`</a>`;
        tmpHtml.push(
            <a 
            key={"tmphtml"+i}
            className={`${styles.pageLink} `+(paginate.page_at==i?styles.aActive:"")} 
            tag={i}  
            onClick={(e)=>props.clickEvent(e,i)}
            >
                {i}
            </a>
        );
        }
    }

    let tmpFirstHtml =[];
    if(parseInt(paginate.page_at)>1){
   // tmpFirstHtml = `<a class="page-link " tag="1" href="${_root+"?page_at=1"}" >First</a>`;
        tmpFirstHtml.push(
            <a key={"atmpfirst"} className={styles.pageLink} tag="1" 
            onClick={(e)=>props.clickEvent(e,1)}
            >First</a>
        );
    }

    let tmpLastHtml = [];
    if(paginate.totalPage!=paginate.page_at){
        tmpLastHtml.push(
            <a key={"atmpLastHtml"} className={styles.pageLink} tag={paginate.totalPage}
            onClick={(e)=>props.clickEvent(e,paginate.totalPage)}
            >Last</a>
        );
        //tmpLastHtml = `<a class="page-link " tag="`+paginate.totalPage+`" href="${_root+"?page_at="+paginate.totalPage}" >Last </a>`;
    }
    

    //let final = tmpFirstHtml + tmpHtml + tmpLastHtml;
    let finalHtml = tmpFirstHtml.concat(tmpHtml,tmpLastHtml);

    return(
        <>
            <div 
                className={styles.InnerPagination}
            >
                {finalHtml}
            </div>
        </>
    );
    
}