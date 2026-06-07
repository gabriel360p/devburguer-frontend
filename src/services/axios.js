import axios from 'axios'
const base_url = 'http://localhost:3001/';
import { useUser } from '../hooks/UserContext';

export const api = axios.create({
    baseURL: base_url,
    timeout: 5000,
})

//interceptando a request para injetar o token jwt se ele existir
api.interceptors.request.use((config) => {

    /*
        Meu token eu recebo junto dos dados do usuário, logo é só buscar o usuário la no localstorage
    */

    /*
        Quando o usuário entrar pela primeira vez, a primeira request que ele vai mandar para o back-end vai ser
        com os dados do login, portando o usuário ainda não vai ter os dados salvos no localstorage, logo o app 
        não vai conseguir pegar o token no localstorage, pq não tem nada lá ainda, logo vai da um erro e travar o sistema
        por isso temos a verificação abaixo: se não tiver nada no localstorage é pq o usuário esta fazendi login agora
        e o app precisa esperar o login terminar pra receber todos os dados, ai então depois, com os dados salvos,
        ele vai ter um token pra poder ser consultado nas próximas requests
    */
    if (!localStorage.getItem('devburguer:userData')) return config

    const user = localStorage.getItem('devburguer:userData');
    const token = JSON.parse(user).token

    if (token) config.headers.set("Authorization", `Bearer ${token}`)
    return config

    return config
    console.log(error)

})
