import axios from 'axios';

const api = axios.create({
    baseURL: 'https://localhost:7016/api',
    headers: {
        'Content-Type': 'application/json',
    }
});
export default api;