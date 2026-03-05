import axios from 'axios';

export type RequestConfig = {
    method: 'GET' | 'POST' | 'PUT' | 'DELETE';
    baseURL: string; // e.g., 'http://localhost:3000'
    params?: Record<string, string | number | boolean>;
    query?: Record<string, string | number | boolean>;
    url: string; // /api/access-control/rules/:id
    data?: any;
    headers?: Record<string, string>;
};

import type { AxiosInstance } from 'axios';

interface IRequestService {
    axiosClient: AxiosInstance;

    request(config: RequestConfig): Promise<any>;
    requestRaw(config: RequestConfig): Promise<any>;
}

export class RequestService implements IRequestService {
    axiosClient: AxiosInstance;

    constructor(axiosClient?: AxiosInstance) {
        this.axiosClient = axiosClient || axios.create();
    }

    #formatUrl(
        baseURL: string,
        url: string,
        params?: Record<string, string | number | boolean>
    ): string {
        // Ensure baseURL ends with a slash and url does not start with one
        const formattedBaseURL = baseURL.endsWith('/') ? baseURL : `${baseURL}/`;
        const formattedUrl = url.startsWith('/') ? url.substring(1) : url;

        // Replace URL params (e.g., :id) with actual values from params
        let finalUrl = `${formattedBaseURL}${formattedUrl}`;
        if (params) {
            Object.keys(params).forEach((key) => {
                finalUrl = finalUrl.replace(`:${key}`, encodeURIComponent(String(params[key])));
            });
        }

        return finalUrl;
    }

    async #request(config: RequestConfig, client: AxiosInstance): Promise<any> {
        const { method, baseURL, url, params, query, data, headers } = config;
        try {
            const response = await client.request({
                method,
                baseURL,
                url: this.#formatUrl(baseURL, url, params),
                params: query,
                data,
                headers,
            });
            return response.data;
        } catch (error) {
            console.error('API request error:', error);
            throw error;
        }
    }

    async request(config: RequestConfig): Promise<any> {
        return this.#request(config, this.axiosClient);
    }

    async requestRaw(config: RequestConfig): Promise<any> {
        const rawClient = axios.create({});

        return this.#request(config, rawClient);
    }
}
