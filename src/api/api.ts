import axios from "axios";

//Criando arquivo padrao para chamadas dos endpoints
export const api = axios.create({baseURL: import.meta.env.VITE_URL_API_SERVER});