import { createContext, useContext, useEffect, useState } from "react";

//inicializando o context que será compartilhado pelo resto do app
const UserContext = createContext(null);

//provedor do UserContext -> ele é do Context, mas nesse caso estamos usando para criar o UserContext
export const UserProvider = ({ children }) => {//capturando o children, que nesse sentido, que o context engloba toda a aplicação, o children é a gente pegando a nossa aplicação para que ela posssa ser montada

    //Usando o state pra manter os dados atualizados e disparar re-renders em caso de mudança
    const [userInfo, setUserInfo] = useState({})
    console.log('provider montou')

    /* 
        Essa função é uma intermediária:
        Usamos o localstorage para armazenar de forma persistente os dados do usuário
        e usamos o state para guardar na memória do app, pórem esse valor sempre é perdido após refresh, por isso usamos
        o localstorage.
        Ao juntar os dois, temos dados atualizados (pq o state atualiza a tela) e persistentes(dados que não se perdem após refresh)

        O localstorage não consegue armazenar objetos, apenas strings, por isso usamos convertemos objetos json em strings com
        estrutura json, pois depois podemos apenas converter string -> objeto json válido
    */
    const putUserData = (userData) => {//userData são os dados que estou recebendo do login

        //memoria ram -> flash -> boot inicial, após refresh se perde tudo, quem recupera é o HD (useEffect), por isso definimos USER aqui e lá
        setUserInfo(userData)//salvando os dados do usuário no state
        //salvando os dados do usuário no localstorage após ele passar pelo login e pela verificação do token jwt
        localStorage.setItem('devburguer:userData', JSON.stringify(userData))
    }

    const logout = () => {
        localStorage.removeItem('devburguer:userData')
        setUserInfo({})
    }

    useEffect(() => {

        //HD -> persistente
        const user = localStorage.getItem('devburguer:userData')
        if (user) {
            setUserInfo(JSON.parse(user))
        }
    }, [])

    return (
        //Desse maneira a gente defini um valor para o nosso context
        <UserContext.Provider value={{ userInfo, putUserData, logout }}>
            {/* Children é a nossa aplicação que agora tem como pai o context, porque ele agora envolve toda a aplicação */}
            {children}
        </UserContext.Provider>
    )
}

//esse é o hook personalizado que nós estamos criando para acessar o valor, enquanto o código de acima é para montar o context
export const useUser = () => {

    const context = useContext(UserContext)

    if (!context)
        throw new Error('useUser deve ser utilizado dentro de um UserProvider')

    return context
}