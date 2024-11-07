import Link from 'next/link'
import getConfig from 'next/config'
const { serverRuntimeConfig, publicRuntimeConfig } = getConfig()

//import { DefaultColor,IMAGE_Domain,APP_DOMAIN } from "../config";
let DefaultColor = "#788EBA";
let IMAGE_Domain = publicRuntimeConfig.NEXT_PUBLIC_ImageDomain;
let APP_DOMAIN = publicRuntimeConfig.NEXT_PUBLIC_AppDomain;

//import styles from "../../styles/componentItem.module.css";
import articleStyle from "./article.module.css";

export default function Article({ ...props }) {
  // let item = {
  //     id:"1",
  //     title:"this is title",
  //     image:"media/m1.png",
  //     link:"http://www.google.com",
  //     intro:"this is intro<br/>akn",
  //     created_at:"this is created at",
  //     categories:[]
  // }
  let item = props.item;
  let categories = item.categories.map((element: any, index: number) => {
    return (index === 0 ?
      <Link key={"abuttoncategory" + element.id} href={APP_DOMAIN + "category/" + element.name.toLowerCase()} className="componentArticleAbutton" >
        {element.name}
      </Link>
      :
      <Link key={"abuttoncategory" + element.id} href={APP_DOMAIN + "category/" + element.name.toLowerCase()} className="componentArticleAbutton marginLeft5px" >
        {element.name}
      </Link>
    );
  });
  return (
    <div className={articleStyle.mainContainer}>
      <div className={articleStyle.imageContainer}>
        <img alt={item.title} src={IMAGE_Domain + item.image} width="100%" />
      </div>

      <div className={articleStyle.body}>
        <div className={articleStyle.categoryContainer}>
          {categories}
        </div>
        <div className={articleStyle.titleContainer}>
          <Link href={APP_DOMAIN + "article/" + item.link} className="componentArticleTitleCaption">
            {item.title}
          </Link>
        </div>
        <div className={articleStyle.footerContainer}>
          <label className="componentArticleReleaseDate">{item.createdAt}</label>
          <Link href={APP_DOMAIN + "article/" + item.link} className="componentArticleAbutton">

            Read  &nbsp;<i color="#ffffff" className={" fas fa-chevron-circle-right"} />
          </Link>

        </div>
      </div>
    </div>
  )
}
