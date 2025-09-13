import { rejects } from "assert";
import { resolve } from "path";
import { getAccessToken } from "../lib/actions";

/* const apiService = {
    get: async function (url: string): Promise<any> {
        console.log('get', url);

        return new Promise((resolve, rejects) => {
            fetch(`${process.env.NEXT_PUBLIC_API_HOST}${url}`, {
                method: "GET",
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            })
            .then(response => response.json())
            .then((json) => {
                console.log('Response:', json);
                resolve(json);
            })
            .catch((error) => {
                rejects(error);
            });
        })
    },

    post: async function (url: string, data: any): Promise<any> {
        console.log('post', url, data);

        return new Promise((resolve, rejects) => {
            fetch(`${process.env.NEXT_PUBLIC_API_HOST}${url}`, {
                method: "POST",
                body: data,
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            })
            .then(response => response.json())
            .then((json) => {
                console.log('Response:', json);
                resolve(json);
            })
            .catch((error) => {
                rejects(error);
            });
        })
    }
};

export default apiService; */

const buildUrl = (url: string) => {
    const host = process.env.NEXT_PUBLIC_API_HOST || "";
    if (!host.endsWith("/") && !url.startsWith("/")) {
        return host + "/" + url;
    }
    if (host.endsWith("/") && url.startsWith("/")) {
        return host + url.slice(1);
    }
    return host + url;
};

const apiService = {
    get: async function (url: string): Promise<any> {
        console.log('get', url);

        const token = await getAccessToken();

        return new Promise((resolve, rejects) => {
            fetch(buildUrl(url), {
                method: "GET",
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            })
            .then(response => response.json())
            .then((json) => {
                console.log('Response:', json);
                resolve(json);
            })
            .catch((error) => {
                rejects(error);
            });
        });
    },

    post: async function (url: string, data: any): Promise<any> {
        console.log('post', url, data);

        const token = await getAccessToken();

        return new Promise((resolve, rejects) => {
            fetch(buildUrl(url), {
                method: "POST",
                body: JSON.stringify(data),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            })
            .then(response => response.json())
            .then((json) => {
                console.log('Response:', json);
                resolve(json);
            })
            .catch((error) => {
                rejects(error);
            });
        });
    }
};

export default apiService;