import { rejects } from "assert";
import { resolve } from "path";
import { getAccessToken } from "../lib/actions";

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
    console.log("GET", url);
    try {
      const token = localStorage.getItem("accessToken") || (await getAccessToken());

      const response = await fetch(buildUrl(url), {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      const contentType = response.headers.get("content-type");
      let data;
      if (contentType?.includes("application/json")) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      if (!response.ok) {
        return { error: data };
      }

      return data;
    } catch (err) {
      console.error("API GET error:", err);
      return { error: ["Network or server error"] };
    }
  },

  post: async function (url: string, data: any): Promise<any> {
    console.log("POST", url, data);
    try {
      const token = localStorage.getItem("accessToken") || (await getAccessToken());

      let options: RequestInit = {
        method: "POST",
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      };

      if (data instanceof FormData) {
        options.body = data; // for file uploads
      } else {
        options.body = JSON.stringify(data);
        options.headers = { ...options.headers, "Content-Type": "application/json" };
      }

      const response = await fetch(buildUrl(url), options);
      const contentType = response.headers.get("content-type");

      let responseData;
      if (contentType?.includes("application/json")) {
        responseData = await response.json();
      } else {
        responseData = await response.text();
      }

      if (!response.ok) {
        return { error: Array.isArray(responseData) ? responseData : [responseData] };
      }

      return responseData;
    } catch (err) {
      console.error("API POST error:", err);
      return { error: ["Network or server error"] };
    }
  },
};

export async function publicGet(url: string) {
  const response = await fetch(buildUrl(url), {
    headers: {
      "Accept": "application/json",
    },
    cache: "no-store", // avoid stale data
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch: ${response.status}`);
  }
  return response.json();
}


export default apiService;
