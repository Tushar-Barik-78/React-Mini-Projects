import axios from "axios";

const api = axios.create({
    baseURL:process.env.API_KEY,
})


export const currencyConverter = (fromCurrency,toCurrency,amount) =>{
    return api.get(`/pair/${fromCurrency}/${toCurrency}/${amount}`);
}