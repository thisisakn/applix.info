
import { RestApi } from '@/utility/restApi';
import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

export const b64toBlob = (b64Data: string, contentType: string, sliceSize: number = 512) => {
  contentType = contentType || '';
  sliceSize = sliceSize || 512;

  const byteCharacters = atob(b64Data);
  const byteArrays = [];

  for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
    const slice = byteCharacters.slice(offset, offset + sliceSize);

    const byteNumbers = new Array(slice.length);
    for (let i = 0; i < slice.length; i++) {
      byteNumbers[i] = slice.charCodeAt(i);
    }
    byteArrays.push(new Uint8Array(byteNumbers));
  }

  return new Blob(byteArrays, { type: contentType });
}//end b64toBlob

export const imageService = {
  async upload(imageName: string, base64Image: string) {
    const url = '/api/v1/dashboard/image/upload';
    const payLoad = new FormData();

    const block = base64Image.split(";");
    // Get the content type of the image
    const contentType = block[0].split(":")[1];// In this case "image/gif"
    // get the real base64 content of the file
    const realData = block[1].split(",")[1];// In this case "R0lGODlhPQBEAPeoAJosM...."
    const blob = b64toBlob(realData, contentType);
    payLoad.append('image', blob, imageName);

    RestApi.post(url, payLoad)
  },
  async getImageList() {

  }
}