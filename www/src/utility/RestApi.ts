import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

type TMethods = 'POST' | 'GET';
const makeRequest = async (method: TMethods, url: string, data: unknown) => {
  return await new Promise((resolve, reject) => {
    const _url = publicRuntimeConfig.NEXT_PUBLIC_ApiDomain + url;
    fetch(_url, {
      body: JSON.stringify(data),
      headers: {
        'Content-Type': 'application/json'//,
        // 'x-access-token':authUser.token
      },
      method: method
    })
      .then(async (res) => {
        const data = await res.json();
        if (res.status === 200) {
          return { statusCode: res.status, data: data }
        }
        else {
          return { statusCode: res.status, message: data.msg }
        }
      })
      .then((result) => {
        resolve(result)
      })
      .catch(error => {
        reject(error)
      });
  });
}

export const RestApi = {
  post: async (url: string, data: unknown) => await makeRequest('POST', url, data),
  get: async (url: string, data: unknown) => await makeRequest('GET', url, data),
}
