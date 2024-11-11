import Link from 'next/link'
import Image from 'next/image'
import getConfig from 'next/config'
const { publicRuntimeConfig } = getConfig()

const IMAGE_Domain = publicRuntimeConfig.NEXT_PUBLIC_ImageDomain;
const APP_DOMAIN = publicRuntimeConfig.NEXT_PUBLIC_AppDomain;

import articleStyle from "./Tutorial.module.css";
import { TCategory } from 'app/types';
export default function Tutorial({ ...props }) {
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
      <Link key={"aButtonCategory" + element._id} href={APP_DOMAIN + "category/" + element.name.toLowerCase()} className="componentArticleAButton" >
        {element.name}
      </Link>
      :
      <Link key={"aButtonCategory" + element._id} href={APP_DOMAIN + "category/" + element.name.toLowerCase()} className="componentArticleAButton marginLeft5px" >
        {element.name}
      </Link>
    );
  });

  return (
    <div className={articleStyle.mainContainer}>
      <Link href={APP_DOMAIN + "tutorial/" + item.link} className={articleStyle.imageContainer}>
        <Image
          alt={item.title}
          src={IMAGE_Domain + item.image}
          width={0}
          height={0}
          sizes="100vw"
          style={{ width: '100%', height: 'auto' }}
        />
      </Link>
      <div className={articleStyle.body}>
        <div className={articleStyle.categoryContainer}>
          {categories}
        </div>
        <div className={articleStyle.titleContainer}>
          <Link href={APP_DOMAIN + "tutorial/" + item.link} className="componentArticleTitleCaption">
            {item.title}
          </Link>
        </div>
        <div className={articleStyle.footerContainer}>
          <label className="componentArticleReleaseDate">{item.createdAt}</label>
          <Link href={APP_DOMAIN + "article/" + item.link} className="componentArticleAButton">
            Read  &nbsp;<i color="#ffffff" className={" fas fa-chevron-circle-right"} />
          </Link>
        </div>
      </div>
    </div>
  )
}
