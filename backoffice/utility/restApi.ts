/*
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
  */
import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

type TMethods = 'POST' | 'GET';
const makeRequest = async (method: TMethods, url: string, parameters: unknown) => {
  return await new Promise((resolve) => {
    const _url = publicRuntimeConfig.NEXT_PUBLIC_ApiDomain + url;
    console.log('_url', _url)
    fetch(_url, {
      body: JSON.stringify(parameters),
      headers: {
        'Content-Type': 'application/json'//,
        // 'x-access-token':authUser.token
      },
      method: 'POST'
    })
      .then((res) => res.json())
      .then((result) => {
        resolve(result)
      });
  });
}
export const RestApi = {
  post: async (url: string, parameters: unknown) => await makeRequest('POST', url, parameters),
  get: async (url: string, parameters: unknown) => await makeRequest('GET', url, parameters),
}