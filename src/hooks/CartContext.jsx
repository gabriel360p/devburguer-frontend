import { useContext, createContext, useEffect, useState } from "react";

//iniciando o CartContext como um objeto vazio
const CartContext = createContext(null)

//definindo oq o CartContext pode fazer
export const CartProvider = ({ children }) => {
    const [cartProducts, setCartProducts] = useState([]);


    const updateLocalStorage = (products) => {
        localStorage.setItem('devburguer:cartInfo', JSON.stringify(products))

    }

    const putProductInCart = (product) => {
        //procurando se o produto já existe no carrinho se sim ele incrementa se não add no carrinho
        const cartIndex = cartProducts.findIndex((prd) => prd.id === product.id);
        let newProductsInCart = []
        if (cartIndex >= 0) {
            newProductsInCart = cartProducts
            newProductsInCart[cartIndex].quantity += 1
            setCartProducts(newProductsInCart)
        } else {
            //criando o campo de quantidade, ja que esse produto não estava no carrinho e agora vai está
            product.quantity = 1
            newProductsInCart = [...cartProducts, product]
            setCartProducts(newProductsInCart)
        }

        updateLocalStorage(newProductsInCart)
    }

    const deleteProductInCart = (product) => {
        //filtrando os produtos que possuem um id diferente daquele que queremos apagar, estamos isolando ele kkk
        const newCart = cartProducts.filter((prd) => prd.id !== product.id)
        setCartProducts(newCart)
        updateLocalStorage(newCart)
    }

    const increaseProductInCart = (product) => {
        const newCart = cartProducts.map(prd => {
            return prd.id === product.id ? { ...prd, quantity: prd.quantity + 1 } : prd
        })

        setCartProducts(newCart)
        updateLocalStorage(newCart)
    }

    const decreaseProductInCart = (product) => {
        const cartIndex = cartProducts.findIndex((prd) => prd.id === product.id);
        if (cartProducts[cartIndex].quantity > 1) {
            const newCart = cartProducts.map(prd => {
                return prd.id === product.id ? { ...prd, quantity: prd.quantity - 1 } : prd
            })
            setCartProducts(newCart)
            updateLocalStorage(newCart)

        } else {
            // setCartProducts(product.id)
        }

    }

    const clearCart = () => {
        setCartProducts({})
        updateLocalStorage([])
    }


    useEffect(() => {
        if (localStorage.getItem('devburguer:cartInfo')) {
            const loadProducts = localStorage.getItem('devburguer:cartInfo')
            setCartProducts(JSON.parse(loadProducts))
        } else {
            localStorage.setItem('devburguer:cartInfo', JSON.stringify(cartProducts))
        }
    }, [])

    return (
        //Mostrando ao CartContext o que ele pode fazer
        <CartContext.Provider value={
            {
                cartProducts,
                putProductInCart,
                deleteProductInCart,
                increaseProductInCart,
                decreaseProductInCart,
                clearCart
            }
        }>
            {children}
        </CartContext.Provider>
    )
}


//Injetando/criando o CartContext no useCart Hook
export const useCart = () => {
    //criando o hook
    const context = useContext(CartContext)

    //verificando se a sua chamada esta sendo feita dentro do seu provedor
    if (!context) throw new Error('useCart foi chamado fora de seus limites')

    //retornando contexto caso a validação falhe
    return context;
}
