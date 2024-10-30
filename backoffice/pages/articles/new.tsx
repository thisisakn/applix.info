import React, { useEffect, useState } from "react";
import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

import NewArticleContainer from '@/containers/articles/newArticle/newArticle.container';
import { RestApi } from '@/utility/restApi';
import { b64toBlob } from '@/utility/ajax.function'
interface IProps {
  query: any
}

export async function getServerSideProps(context: IProps) {
  // const query = context.query;
  const parameters = {};

  const { data: serverSideCategoryList } = await RestApi.post('api/v1/dashboard/article/list', parameters) //getData(_parameters, 'api/v1/dashboard/article/list');

  return { props: { serverSideCategoryList } }

}
interface INewArticle {
  serverSideCategoryList: unknown
}

export default function NewArticle({ serverSideCategoryList }: INewArticle) {
  const header = {
    title: "Report List",
    description: "this is description",
    pageName: "Report : List",
    activeLink: "article"
  };

  type TType = 'infoElements' | 'categoryElements' | 'detailsElements' | 'previewElements';
  type TArticleDetail = {
    id?: number,
    article_id?: number,
    type?: string,
    asc_index?: number,
    title?: string,
    value?: string,
    before_description?: string,
    after_description?: string,
    created_at?: string,
    updated_at?: string,
    deleted_at?: string,

  };
  const [_showLoadingBox, setShowLoadingBox] = useState(false);
  const [_title, setTitle] = useState('');
  const [_link, setLink] = useState('');
  const [_status, setStatus] = useState(1);
  const [_metaTag, setMetaTag] = useState('');
  const [_intro, setIntro] = useState('');
  const [_description, setDescription] = useState('');
  // const [_state, setState] = React.useState();
  const [_categoryImage, setCategoryImage] = useState("")
  const [_categoryImageFile, setCategoryImageFile] = useState(null);
  const [_activeTag, setActiveTag] = useState<TType>('infoElements');

  const [_categoryList, setCategoryList] = useState([]);
  const [_selectedCategoryList, setSelectedCategoryList] = useState<string[]>([]);
  const [_articleDetails, setArticleDetails] = useState<TArticleDetail[]>([]);

  type TFileInfo = {
    name: string,
    content: string
  }

  const controller = {
    get showLoadingBox() { return _showLoadingBox },
    setShowLoadingBox(value: boolean) { setShowLoadingBox(value) },

    get title() { return _title },
    setTitle(value: string) { setTitle(value) },

    get link() { return _link },
    setLink(value: string) { setLink(value) },

    get status() { return _status },
    setStatus(value) { setStatus(value) },

    get metaTag() { return _metaTag },
    setMetaTag(value: string) { setMetaTag(value) },

    get intro() { return _intro },
    setIntro(value: string) { setIntro(value) },

    get description() { return _description },
    setDescription(value: string) { setDescription(value) },

    get categoryImage() { return _categoryImage },
    setCategoryImage(value: string) { setCategoryImage(value) },

    get categoryImageFile() { return _categoryImageFile },
    setCategoryImageFile(value: string) { setCategoryImageFile(value) },

    get activeTag() { return _activeTag },
    setActiveTag(value: TType) { setActiveTag(value) },

    get categoryList() { return _categoryList },
    setCategoryList(value) { setCategoryList(value) },

    get selectedCategoryList() { return _selectedCategoryList },
    setSelectedCategoryList(value: string[]) { setSelectedCategoryList(value) },

    get articleDetails() { return _articleDetails },
    setArticleDetails(value: TArticleDetail[]) {
      setArticleDetails(value)
    },

    addArticleDetail() {
      const details: TArticleDetail[] = [..._articleDetails, {
        type: 'code',
        asc_index: _articleDetails.length,
        title: 'tittlleee',
        value: 'value',
        before_description: 'string',
        after_description: 'string',
      }]
      setArticleDetails(details)
    },

    uploadImage(fileInfo: TFileInfo) {
      console.log('this is callback')
      console.log('image info', fileInfo)

      const block = fileInfo.content.split(";");
      // Get the content type of the image
      const contentType = block[0].split(":")[1];// In this case "image/gif"
      // get the real base64 content of the file
      const realData = block[1].split(",")[1];// In this case "R0lGODlhPQBEAPeoAJosM...."
      console.log('realData, contentType', realData, contentType)
      const blob = b64toBlob(realData, contentType);
      const payLoad = new FormData();
      payLoad.append('imgFile', blob, fileInfo.name);
      // RestApi.post('api/v1/dashboard/image/upload', payLoad)
      console.log('blob', blob)
      // const payLoad = {
      //   name: fileInfo.name,
      //   blob

      // }
      RestApi.upload('api/v1/dashboard/image/upload', payLoad)
    },



  }
  return (
    <NewArticleContainer
      header={header}
      controller={controller}
    ></NewArticleContainer>
  )
}