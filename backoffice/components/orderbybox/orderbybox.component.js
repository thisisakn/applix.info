

const styles = {
    container:{
        backgroundColor:"var(--theme)",
        backgroundColor:"var(--theme-container)",
        borderRadius:5,
        color:"#ffffff",
        color:"var(--theme)",
        border:"1px solid var(--theme)",
        
    },
    textbox:{
        border:'1px solid var(--theme)',
        borderRadius:5,
        padding:5,
        width:250,
    },
    caption:{
        paddingLeft:10,
        paddingRight:10
    },
    select:{
        borderRadius:5,
        border:"none",
        borderLeft:'1px solid var(--theme)',
        padding:5,
        paddingRight:10,
        paddingLeft:10,
        cursor:'pointer',
        color:'var(--theme)',
        width:200
    },
    orderBy:{
        marginLeft:20,
        border:'1px solid var(--theme)',
        padding:5,
        borderRadius:5,
        color:'var(--theme)'
    }
}

export default function OrderByBox({ ...props }) {
    let options = props.orderby.map((x,i)=>{
        return <option key={"orderkey"+i} value={x.value}>{x.name}</option>
    });
    return(
        <>
            <div style={Object.assign(styles.container,props.styles)}>
                <span style={styles.caption}>Order By</span>
                <select 
                    name="orderBy"
                    style={styles.select}
                    onChange={props.onOrderByChange}
                >
                    {options}
                </select>
            </div>
            <select 
                name="orderType"
                style={styles.orderBy}
                onChange={props.onOrderTypeChange}
            >
                <option value="desc">DESC</option>
                <option value="asc">ASC</option>
            </select>
        </>
    );
}