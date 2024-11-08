import Link from 'next/link'
import Image from 'next/image'
import getConfig from 'next/config'
const { publicRuntimeConfig } = getConfig()

const IMAGE_Domain = publicRuntimeConfig.NEXT_PUBLIC_ImageDomain;
const APP_DOMAIN = publicRuntimeConfig.NEXT_PUBLIC_AppDomain;

import articleStyle from "./article.module.css";
import { TCategory } from 'app/types';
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
  const item = props.item;
  const categories = item.categories.map((element: TCategory, index: number) => {
    return (index === 0 ?
      <Link key={"abuttoncategory" + element._id} href={APP_DOMAIN + "category/" + element.name.toLowerCase()} className="componentArticleAbutton" >
        {element.name}
      </Link>
      :
      <Link key={"abuttoncategory" + element._id} href={APP_DOMAIN + "category/" + element.name.toLowerCase()} className="componentArticleAbutton marginLeft5px" >
        {element.name}
      </Link>
    );
  });

  return (
    <div className={articleStyle.mainContainer}>
      <div className={articleStyle.imageContainer}>
        <Image
          alt={item.title}
          src={IMAGE_Domain + item.image}
          // width={200}
          // height={200}
          width={0}
          height={0}
          sizes="100vw"
          style={{ width: '100%', height: 'auto' }}
        />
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
