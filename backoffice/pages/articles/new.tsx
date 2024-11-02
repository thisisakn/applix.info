import React, { useState } from 'react';
import Swal from 'sweetalert2';

import { TApiResponse, TDic } from '@/types';
// import getConfig from 'next/config';
// const { publicRuntimeConfig } = getConfig();

import NewArticleContainer from '@/containers/articles/newArticle/newArticle.container';
import { RestApi } from '@/utility/restApi';
import { b64toBlob } from '@/utility/ajax.function'
// interface IProps {
//   query: any
// }

// export async function getServerSideProps(context: IProps) {
export async function getServerSideProps() {
  // const query = context.query;
  const parameters = {};

  const serverSideCategoryList = await RestApi.post('api/v1/dashboard/category/list', parameters) //getData(_parameters, 'api/v1/dashboard/article/list');
  return { props: { serverSideCategoryList } }

}
type ICategory = {
  _id: string,
  name: string,
  description: string,
  meta: string,
  parent_id: number,
  deleted_at: string
}
interface INewArticle {
  serverSideCategoryList: ICategory[]
}

type TArticle = {
  _id: string,
  intro: string
}
type TResult = {
  message: string,
  fileName: string,
}


export default function NewArticle({ serverSideCategoryList }: INewArticle) {
  console.log('serverSideCategoryList', serverSideCategoryList)
  const header = {
    title: "Report List",
    description: "this is description",
    pageName: "Report : List",
    activeLink: "article"
  };

  type TType = 'infoElements' | 'categoryElements' | 'detailsElements' | 'previewElements';
  // type TArticleDetailKey = "_id" | "article_id" | "type" | "asc_index" | "title" | "value" | "before_description" | "after_description" | "created_at" | "updated_at" | "deleted_at"
  interface TArticleDetail {
    _id?: string,
    article_id?: string,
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
  const [_id, setId] = useState('');
  const [_title, setTitle] = useState('');
  const [_articleImage, setArticleImage] = useState('');
  const [_link, setLink] = useState('');
  const [_status, setStatus] = useState<number>(1);
  const [_metaTag, setMetaTag] = useState('');
  const [_intro, setIntro] = useState('');
  const [_description, setDescription] = useState('');
  const [_categoryImage, setCategoryImage] = useState("")
  const [_categoryImageFile, setCategoryImageFile] = useState<string>("");
  const [_activeTag, setActiveTag] = useState<TType>('infoElements');
  const [_categoryList, setCategoryList] = useState<ICategory[]>(serverSideCategoryList);
  const [_selectedCategoryList, setSelectedCategoryList] = useState<string[]>([]);
  const [_articleDetails, setArticleDetails] = useState<TArticleDetail[]>([
    {
      type: 'code',
      asc_index: 1,
      title: '',
      value: '',
      before_description: '',
      after_description: '',
    }
  ]);

  type TFileInfo = {
    name: string,
    content: string
  }

  const controller = {
    get showLoadingBox() { return _showLoadingBox },
    setShowLoadingBox(value: boolean) { setShowLoadingBox(value) },

    get id() { return _id },
    setId(value: string) { setId(value) },
    get title() { return _title },
    setTitle(value: string) { setTitle(value) },

    get articleImage() { return _articleImage },
    setArticleImage(value: string) { setArticleImage(value) },

    get link() { return _link },
    setLink(value: string) { setLink(value.replace(' ', '-')) },

    get status() { return _status },
    setStatus(value: number) { setStatus(value) },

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
    setCategoryList(value: ICategory[]) { setCategoryList(value) },

    get selectedCategoryList() { return _selectedCategoryList },
    setSelectedCategoryList(value: string[]) { setSelectedCategoryList(value) },

    get articleDetails() { return _articleDetails },
    setArticleDetails(value: TArticleDetail[]) {
      setArticleDetails(value)
    },

    addArticleDetail() {
      const addMore = () => {
        const details: TArticleDetail[] = [..._articleDetails, {
          type: 'code',
          asc_index: _articleDetails.length,
          title: '',
          value: '',
          before_description: '',
          after_description: '',
        }]
        setArticleDetails(details)
      }
      if (_articleDetails.length === 0) {
        addMore();
      }
      else {
        const lastIndex = _articleDetails.length - 1;
        const lastElement = _articleDetails[lastIndex];

        if (lastElement.value === '') {
          Swal.fire({
            title: "Validation!",
            text: "Please fill up all necessary inputs",
            icon: "error"
          });
        }
        else {
          addMore();
        }
      }
    },
    async clickNext() {
      if (_activeTag === 'infoElements') {
        if (_title === '' || _link === '' || _metaTag === '' || _articleImage === '' || _description === '' || _intro === '') {
          Swal.fire({
            title: "Validation!",
            text: "Please fill up all necessary inputs",
            icon: "error"
          });
        }
        else {
          await controller.submitArticle() as TArticle;

        }
      }
      else if (_activeTag === 'categoryElements') {
        if (_selectedCategoryList.length === 0) {
          Swal.fire({
            title: "Validation!",
            text: "Please choose a least one category!",
            icon: "error"
          });
        }
        else {
          await controller.submitArticleCategory() as TArticle;
          controller.setActiveTag('detailsElements')
        }
      }
      else if (_activeTag === 'detailsElements') {
        controller.setActiveTag('previewElements')
      }
    },
    removeArticleDetail(index: number) {
      _articleDetails.splice(index, 1);
      setArticleDetails([..._articleDetails.splice(index, 1)]);
    },
    updateArticleDetail<T>(index: number, key: keyof T, value: T[keyof T]) {
      const details: T[] = [..._articleDetails] as T[];

      if (index >= 0 && index < _articleDetails.length) {
        details[index][key] = value;
      }
      setArticleDetails(details as TArticleDetail[]);
    },
    async upload(fileInfo: TFileInfo) {
      const block = fileInfo.content.split(";");
      // Get the content type of the image
      const contentType = block[0].split(":")[1];// In this case "image/gif"
      // get the real base64 content of the file
      const realData = block[1].split(",")[1];// In this case "R0lGODlhPQBEAPeoAJosM...."
      const blob = b64toBlob(realData, contentType);
      const payLoad = new FormData();
      payLoad.append('imgFile', blob, fileInfo.name);

      return await RestApi.upload('api/v1/dashboard/image/upload', payLoad) as TResult;
    },
    async uploadImage(fileInfo: TFileInfo) {
      const result: TResult = await controller.upload(fileInfo) as TResult;
      setArticleImage(result.fileName)
    },
    async uploadArticleDetail(fileInfo: TFileInfo, index: number) {
      const result: TResult = await this.upload(fileInfo) as TResult;
      this.updateArticleDetail(index, 'value', result.fileName);
    },
    async submitArticle() {
      const payLoad = {
        _id: _id,
        title: _title,
        link: _link,
        status: _status,
        metaTag: _metaTag,
        intro: _intro,
        description: _description,
        image: _articleImage
      }
      try {
        const result: TApiResponse<TArticle> = await RestApi.post('api/v1/dashboard/article/save', payLoad) as TApiResponse<TArticle>
        console.log('result', result)
        if (result.statusCode == 200) {
          const data: TArticle = result.data as TArticle;
          // setId(result._id);
          setId(data._id);
          controller.setIntro(data.intro)
          controller.setActiveTag('categoryElements')
          return result;
        }
        else {
          const message: TDic = result.message as TDic;
          let htmlMessage: string[] = [];
          Object.keys(message).map((key) => {
            console.log('key', key, 'value', (message[key] as string[]).join('x'))
            htmlMessage.push(`${key} : ${(message[key] as string[]).join('<br/>')}`)
          })
          Swal.fire({
            title: "Validation!",
            html: htmlMessage.join('<br/>'),
            icon: "error"
          });

        }

      }
      catch (e) {
        console.log('e', e)
        alert(e)
      }

    },
    async submitArticleDetail(index: number) {
      const selectedElement = { ..._articleDetails[index], articleId: _id };
      const result: TArticle = await RestApi.post('api/v1/dashboard/article/detail/save', selectedElement) as TArticle
      // setId(result._id);
      controller.updateArticleDetail(index, '_id', result._id)
      return result;
    },

    async submitArticleCategory() {
      const payLoad = {
        _id: _id,
        categories: _selectedCategoryList.map((_id) => ({ categoryId: _id }))
      }
      const result: TArticle = await RestApi.post('api/v1/dashboard/article/attach/category', payLoad) as TArticle
      setId(result._id);
      return result;
    }
  }
  return (
    <NewArticleContainer
      header={header}
      controller={controller}
    ></NewArticleContainer>
  )
}