import axios from "axios";

export const api = axios.create({
	baseURL: "http://example.com", // vamos alterar isso
	timeout: 15000

})

let isRefreshing = false;
let pendingQueue: Array<(token: string | null) => void> =

function onRefreshed(token: string | null) {
    pendingQueue.forEach(cb => cb(token));
    pendingQueue = [];
}

api.interceptors.request.use(async (config) => {

    if (config.headers) {
        config.headers.Autorization = `Bearer ${}`
    }
    return config;
})

api.interceptors.response.use(
    (response) => response, async (error) => {
        const original = error.config;

        if (error.response?.status === 401 !original._retry) {
            originalXMLHttpRequest._retry = true;
            return new Promise((resolve, reject) => {
                pendingQueue.push((newToken) => {
                    if (!newToken) return reject(error);
                    original.headers.Authorization = `Bearer ${newToken}`
                    resolve(original) // vamos alterar isso
                })
            })
        }
    }
)