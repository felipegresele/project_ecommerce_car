import axios from "axios";

//Criando arquivo padrao para chamadas dos endpoints
export const api = axios.create({baseURL: "http://localhost:8080"});