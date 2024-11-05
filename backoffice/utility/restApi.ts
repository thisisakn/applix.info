import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

type TMethods = 'POST' | 'GET';
const makeRequest = async (method: TMethods, url: string, data: unknown) => {
  return await new Promise((resolve, reject) => {
    const _url = publicRuntimeConfig.NEXT_PUBLIC_ApiDomain + url;
    fetch(_url, {
      body: JSON.stringify(data),
      // body: data,
      headers: {
        'Content-Type': 'application/json'//,
        // 'x-access-token':authUser.token
      },
      method: method
    })
      .then(async (res) => {
        // console.log('res=>', res)
        // if (res.status === 400) {
        //   // process.exit(1)
        //   // throw { statusCode: 400, msg: res.json() }
        //   // return { statusCode: 'fff', msg: res.json() };
        // }
        // else {
        //   return res.json()
        // }
        const data = await res.json();
        if (res.status === 200) {
          // console.log('200')
          return { statusCode: res.status, data: data }
        }
        else {
          console.log('400', res.status)
          return { statusCode: res.status, message: data.msg }
        }

      })
      .then((result) => {
        resolve(result)
      })
      .catch(error => {
        console.log('Error=>:', error)
        reject(error)
      });
  });
}

const upload = async (method: TMethods, url: string, data: any) => {
  return await new Promise((resolve, reject) => {
    const _url = publicRuntimeConfig.NEXT_PUBLIC_ApiDomain + url;
    fetch(_url, {
      // body: JSON.stringify(data),
      body: data,
      headers: {
        // 'Content-Type': 'application/json'//,
        // 'x-access-token':authUser.token
      },
      method: method
    })
      .then((res) => {
        console.log('res', res)

        resolve(res.json())
      })
      // .then((result) => {
      //   console.log('result=====>', result)
      //   resolve(result)
      // })
      .catch(error => {
        reject(error)
      });
  });
}
export const RestApi = {
  post: async (url: string, data: unknown) => await makeRequest('POST', url, data),
  upload: async (url: string, data: unknown) => await upload('POST', url, data),
  get: async (url: string, data: unknown) => await makeRequest('GET', url, data),
}