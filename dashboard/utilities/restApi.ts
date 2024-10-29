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

type TMethods = 'POST' | 'GET';
const makeRequest = async (method: TMethods, url: string, parameters = null) => {
  return await new Promise((resolve) => {
    fetch(url, {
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
  post: async (url: string) => await makeRequest('POST', url),
  get: async (url: string) => await makeRequest('GET', url),
}