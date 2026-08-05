import axios from "axios";
import { getToken, getTokenType } from "../utils/auth";

const client = axios.create({ baseURL: '/test-api' });

client.interceptors.request.use((config) => {
    const token = getToken();
    if (token) {
        config.headers.Authorization = `${getTokenType()} ${token}`;
    }
    return config;
});

export default client;
