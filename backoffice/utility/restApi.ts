import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

type TMethods = 'POST' | 'GET';
const makeRequest = async (method: TMethods, url: string, data: unknown) => {
  return await new Promise((resolve) => {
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
      .then((res) => res.json())
      .then((result) => {
        resolve(result)
      });
  });
}

const upload = async (method: TMethods, url: string, data: unknown) => {
  return await new Promise((resolve) => {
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
      .then((res) => res.json())
      .then((result) => {
        resolve(result)
      });
  });
}
export const RestApi = {
  post: async (url: string, data: unknown) => await makeRequest('POST', url, data),
  upload: async (url: string, data: unknown) => await upload('POST', url, data),
  get: async (url: string, data: unknown) => await makeRequest('GET', url, data),
}