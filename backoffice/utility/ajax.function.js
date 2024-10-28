import getConfig from 'next/config';

import { generateCode } from './generatecode.function';
const { serverRuntimeConfig, publicRuntimeConfig } = getConfig();

export const onImageUpload = async (input, dirName) => {
  return new Promise((resolve, reject) => {
    if (input.files && input.files[0]) {
      let file = input.files[0];
      // let reader = new FileReader();
      if (file.type.match('image.*')) {
        // reader.onload = function(e) {
        let payLoad = new FormData();
        payLoad.append('name', 'category' + generateCode(40));
        payLoad.append('dirs', dirName);
        payLoad.append('img', file);
        console.log('e.target.result', file)
        console.log('payload')
        submitFormData(payLoad, 'imageservice').then(e => resolve(e)).catch(e => reject(e))
        // }
        // reader.readAsDataURL(input.files[0]);

      } else {
        reject('failed to upload')
      }
    } else {
      reject('failed to upload')
    }

  });

}

/*
let data = await getData(_parameters,_serviceName);
setData(data)
*/
export const getData = async (_parameters, _serviceName) => {

  const _url = publicRuntimeConfig.NEXT_PUBLIC_ApiDomain + _serviceName + "/list";
  console.log('_url=>', _url)
  _parameters.row_count = 10;

  return await new Promise((resolve) => {
    fetch(_url, {
      body: JSON.stringify(_parameters),
      headers: {
        'Content-Type': 'application/json'//,
        // 'x-access-token':authUser.token
      },
      method: 'POST'
    })
      .then((res) => res.json())
      .then((data) => {
        resolve(data)
      });
  });
}

export const getCategoryTree = async (_parameters) => {

  const _url = publicRuntimeConfig.NEXT_PUBLIC_ApiDomain + "filters/get-category-tree";

  _parameters.row_count = 10;

  return await new Promise((resolve) => {
    fetch(_url, {
      body: JSON.stringify(_parameters),
      headers: {
        'Content-Type': 'application/json'//,
        // 'x-access-token':authUser.token
      },
      method: 'POST'
    })
      .then((res) => res.json())
      .then((data) => {
        resolve(data)
      });
  });
}

export const getCountryTree = async () => {

  const _url = publicRuntimeConfig.NEXT_PUBLIC_ApiDomain + "filters/get-country-tree";

  return await new Promise((resolve) => {
    fetch(_url, {
      headers: {
        'Content-Type': 'application/json'//,
        // 'x-access-token':authUser.token
      },
      method: 'POST'
    })
      .then((res) => res.json())
      .then((data) => {
        resolve(data)
      });
  });
}


export const getDetail = async (_parameters, _serviceName) => {

  const _url = publicRuntimeConfig.NEXT_PUBLIC_ApiDomain + _serviceName + "/getdetail";


  return await new Promise((resolve) => {
    fetch(_url, {
      body: JSON.stringify(_parameters),
      headers: {
        'Content-Type': 'application/json'//,
        // 'x-access-token':authUser.token
      },
      method: 'POST'
    })
      .then((res) => res.json())
      .then((data) => {
        resolve(data)
      });
  });
}


export const deleteData = async (_parameters, _serviceName) => {

  const _url = publicRuntimeConfig.NEXT_PUBLIC_ApiDomain + _serviceName + "/delete";

  _parameters.row_count = 10;

  return await new Promise((resolve) => {
    fetch(_url, {
      body: JSON.stringify(_parameters),
      headers: {
        'Content-Type': 'application/json'//,
        // 'x-access-token':authUser.token
      },
      method: 'POST'
    })
      .then((res) => res.json())
      .then((data) => {
        // setData(data)
        resolve(data)
      });
  });
}


export const b64toBlob = (b64Data, contentType, sliceSize) => {
  contentType = contentType || '';
  sliceSize = sliceSize || 512;

  var byteCharacters = atob(b64Data);
  var byteArrays = [];

  for (var offset = 0; offset < byteCharacters.length; offset += sliceSize) {
    var slice = byteCharacters.slice(offset, offset + sliceSize);

    var byteNumbers = new Array(slice.length);
    for (var i = 0; i < slice.length; i++) {
      byteNumbers[i] = slice.charCodeAt(i);
    }

    var byteArray = new Uint8Array(byteNumbers);

    byteArrays.push(byteArray);
  }

  var blob = new Blob(byteArrays, { type: contentType });
  return blob;
}//end b64toBlob

export const submitFormData = async (_payLoad, _serviceName) => {

  const _url = publicRuntimeConfig.NEXT_PUBLIC_ApiDomain + _serviceName + "/create";

  return await new Promise((resolve) => {
    fetch(_url, {
      body: _payLoad, //JSON.stringify(_parameters),
      headers: {
        // 'Content-Type': 'multipart/form-data'//,
        // 'x-access-token':authUser.token
      },
      method: 'POST'
    })
      .then(async (res) => {
        console.log('res', res)
        return { 'statusCode': res.status, data: await res.json() }
      })
      .then((re) => {
        console.log('data', re)
        resolve(
          {
            statusCode: re.statusCode,
            response: re.data
          }
        );
      });
  });
}

export const updateFormData = async (_payLoad, _serviceName) => {

  const _url = publicRuntimeConfig.NEXT_PUBLIC_ApiDomain + _serviceName + "/update";

  return await new Promise((resolve) => {
    fetch(_url, {
      body: _payLoad, //JSON.stringify(_parameters),
      headers: {
        // 'Content-Type': 'multipart/form-data'//,
        // 'x-access-token':authUser.token
      },
      method: 'POST'
    })
      .then(async (res) => {
        console.log('res', res)
        return { 'statusCode': res.status, data: await res.json() }
      })
      .then((re) => {
        console.log('data', re)
        resolve(
          {
            statusCode: re.statusCode,
            response: re.data
          }
        );
      });
  });
}