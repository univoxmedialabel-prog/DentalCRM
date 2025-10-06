import axios from 'axios';

// Ստեղծում ենք axios-ի հատուկ օրինակ (instance) մեր նախագծի համար
const api = axios.create({
    baseURL: 'http://localhost:3001', // Մեր Backend-ի հասցեն
});

// Սա «միջնորդ» է, որն աշխատում է ամեն հարցումից առաջ
api.interceptors.request.use(
    (config) => {
        // Ստուգում ենք՝ արդյոք բրաուզերի հիշողության մեջ կա պահպանված «անձնագիր» (token)
        const token = localStorage.getItem('access_token');
        
        // Եթե token-ը կա, ավելացնում ենք այն հարցման վերնագրերի (headers) մեջ
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;

