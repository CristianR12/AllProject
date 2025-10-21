import axios from "axios";

//variable de api 
//const BaseURL='Ruta APi';

export const api = axios.create({
    baseURL,
});

export default api