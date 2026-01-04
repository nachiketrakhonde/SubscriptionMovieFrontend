import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080', // Adjust port if needed
    withCredentials: true // IMPORTANT: Sends the JSESSIONID cookie with requests
});

export default api;