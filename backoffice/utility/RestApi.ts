import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();
// import Router from 'next/router';
import { useRouter } from 'next/router';
import { redirect } from 'next/navigation'
type TMethods = 'POST' | 'GET';
// import { cookies } from 'next/headers';

// const getCookie = (cname: string) => {
//   let name = cname + "=";
//   let ca = document.cookie.split(';');
//   for (let i = 0; i < ca.length; i++) {
//     let c = ca[i];
//     while (c.charAt(0) == ' ') {
//       c = c.substring(1);
//     }
//     if (c.indexOf(name) == 0) {
//       return c.substring(name.length, c.length);
//     }
//   }
//   return "";
// }


const makeRequest = async (method: TMethods, url: string, data: unknown, token: string) => {
  // console.log('cookies', cookies)
  console.log('make requestt token=>', token)
  return await new Promise((resolve, reject) => {
    const _url = publicRuntimeConfig.NEXT_PUBLIC_ApiDomain + url;
    fetch(_url, {
      body: JSON.stringify(data),
      // body: data,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `${token}`
      },
      method: method
    })
      .then(async (res) => {
        const data = await res.json();
        if (res.status === 200) {
          return { statusCode: res.status, data: data }
        }
        else if (res.status === 403) {
          const isClientSide = typeof window !== 'undefined';
          if (isClientSide) {
            window.location.href = '/login';
          }
          else {
            return { statusCode: res.status }
          }
        }
        else {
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

const upload = async (method: TMethods, url: string, data: any, token: string) => {
  return await new Promise((resolve, reject) => {
    const _url = publicRuntimeConfig.NEXT_PUBLIC_ApiDomain + url;
    fetch(_url, {
      // body: JSON.stringify(data),
      body: data,
      headers: {
        // 'Content-Type': 'application/json'//,
        // 'x-access-token':authUser.token
        'Authorization': `${token}`
      },
      method: method
    })
      .then((res) => {
        if (res.status === 403) {
          window.location.href = '/login';
        }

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
  post: async (url: string, data: unknown, token: string) => await makeRequest('POST', url, data, token),
  upload: async (url: string, data: unknown, token: string) => await upload('POST', url, data, token),
  get: async (url: string, data: unknown, token: string) => await makeRequest('GET', url, data, token),
}