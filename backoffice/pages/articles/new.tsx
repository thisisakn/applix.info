import React, { useState } from 'react';
import Swal from 'sweetalert2';
import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

import { TApiResponse, TDic, TArticle, TCategory, TArticleDetail } from '@/types';
import NewArticleContainer from '@/containers/articles/setupArticle/SetupArticle.container';
import { RestApi } from '@/utility/RestApi';
import { b64toBlob } from '@/utility/ajax.function';

import { NextPageContext, NextApiRequest } from 'next';
export async function getServerSideProps(props: NextPageContext) {

  const req: NextApiRequest = props.req as NextApiRequest;
  const token = req.cookies?.token;
  if (!token) {
    return {
      redirect: {
        destination: '/login',  // Where to redirect
        permanent: false,       // Temporary redirect (HTTP 302 by default)
      }
    };
  }

  const parameters = {};
  const result = await RestApi.post('api/v1/dashboard/category/list', parameters, token) as TApiResponse<TCategory>
  const serverSideCategoryList = result.data?.data;
  return { props: { serverSideCategoryList, token } }
}

interface IProps {
  serverSideCategoryList: TCategory[],
  token: string
}

type TResult = {
  message: string,
  fileName: string,
}

export default function NewArticle({ serverSideCategoryList, token }: IProps) {
  const header = {
    title: "Report List",
    description: "this is description",
    pageName: "Report : List",
    activeLink: "articles"
  };

  type TType = 'infoElements' | 'categoryElements' | 'detailsElements' | 'previewElements';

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
  const [_categoryList, setCategoryList] = useState<TCategory[]>(serverSideCategoryList);
  const [_selectedCategoryList, setSelectedCategoryList] = useState<string[]>([]);
  const [_articleDetails, setArticleDetails] = useState<TArticleDetail[]>([
    {
      type: 'code',
      asc_index: 0,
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
    get imageDomain() { return publicRuntimeConfig.NEXT_PUBLIC_ImageDomain },

    get showLoadingBox() { return _showLoadingBox },
    setShowLoadingBox(value: boolean) { setShowLoadingBox(value) },

    get id() { return _id },
    setId(value: string) { setId(value) },
    get title() { return _title },
    setTitle(value: string) { setTitle(value) },

    get articleImage() { return _articleImage },
    setArticleImage(value: string) { setArticleImage(value) },

    get link() { return _link },
    setLink(value: string) { setLink(value.replace(/ /g, '-')) },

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
    setCategoryList(value: TCategory[]) { setCategoryList(value) },

    get selectedCategoryList() { return _selectedCategoryList },
    setSelectedCategoryList(value: string[]) { setSelectedCategoryList(value) },

    get articleDetails() { return _articleDetails },
    setArticleDetails(value: TArticleDetail[]) {
      setArticleDetails(value)
    },

    async addArticleDetail() {
      const addMore = () => {
        const details: TArticleDetail[] = [..._articleDetails, {
          type: 'code',
          asc_index: _articleDetails.length,
          title: '',
          value: '',
          before_description: '',
          after_description: '',
        }];
        setArticleDetails(details);
        return details;
      };
      if (_articleDetails.length === 0) {
        addMore();
      }
      else {
        const lastIndex = _articleDetails.length - 1;
        const lastElement = _articleDetails[lastIndex];
        if (lastElement.value == '') {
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
          await controller.submitArticle() as unknown as TArticle;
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
      // _articleDetails.splice(index, 1);
      const tmpArray = [..._articleDetails];
      tmpArray.splice(index, 1);
      setArticleDetails([...tmpArray]);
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

      return await RestApi.upload('api/v1/dashboard/image/upload', payLoad, token) as TResult;
    },

    async uploadImage(fileInfo: TFileInfo) {
      const result: TResult = await controller.upload(fileInfo) as TResult;

      setArticleImage(result.fileName)
    },

    async uploadArticleDetail(fileInfo: TFileInfo, index: number) {
      const result: TResult = await this.upload(fileInfo) as TResult;
      console.log('result', result)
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
        const result: TApiResponse<TArticle> = await RestApi.post('api/v1/dashboard/article/save', payLoad, token) as TApiResponse<TArticle>
        if (result.statusCode == 200) {
          const data: TArticle = result.data?.data as TArticle;
          setId(data._id);
          controller.setIntro(data.intro)
          controller.setActiveTag('categoryElements')
          return result;
        }
        else {
          const message: TDic = result.message as TDic;
          const htmlMessage: string[] = [];
          Object.keys(message).map((key) => {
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
        alert(e)
      }
    },

    async submitArticleDetail(index: number) {
      const lastElement = _articleDetails[index];
      if (lastElement.value != '') {
        const selectedElement = { ..._articleDetails[index], articleId: _id };
        const result: TApiResponse<TArticle> = await RestApi.post('api/v1/dashboard/article/detail/save', selectedElement, token) as TApiResponse<TArticle>;
        controller.updateArticleDetail(index, '_id', result.data?.data._id);
        return result;
      }
    },

    async submitArticleCategory() {
      const payLoad = {
        _id: _id,
        categories: _selectedCategoryList.map((_id) => ({ categoryId: _id }))
      }
      const result: TArticle = await RestApi.post('api/v1/dashboard/article/attach/category', payLoad, token) as TArticle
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
