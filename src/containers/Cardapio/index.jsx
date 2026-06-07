import { Container, Banner, CategorieMenu, CategorieButton, ProductsContainer } from "./styles";
import { api } from "../../services/axios";
import { useEffect, useState } from "react";

//component centralizado
import { CardProduct } from "../../components/index";

import { Navigate, useLocation, useNavigate } from "react-router-dom";

export function Cardapio() {
    /* 
        useLocation hook, nos ajuda com url e queryParams! Um novo hook finalmente ksksk
    */

    const { search } = useLocation();//Capturando minha URL atual
    const queryParams = new URLSearchParams(search)//Capturando queryParams
    //o + é só pra converter automaticamente a string para number, caso o id venha como string, o + converte para number (genial KKK)
    const categorieID = + queryParams.get('categoria')//Filtrando o queryParams e capturando o valor que ele possui, que nesse caso vai ser o id da categoria que pode vir de qualquer lugar

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [activeCategorie, setActiveCategorie] = useState(() => categorieID ? categorieID : 0);
    const [filterdProducts, setFilterdProducts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        async function loadCategories() {
            const response = await api.get("/categories");

            const newCategories = [
                { id: 0, name: "Todas" },
                ...response.data.categories,
            ];

            setCategories(newCategories);
        }

        async function loadProducts() {
            const response = await api.get("/products");

            setProducts(response.data.products);
        }

        loadCategories();
        loadProducts();
    }, []);

    useEffect(() => {
        if (activeCategorie === 0) {
            setFilterdProducts(products);
            return;
        }

        const newFilteredProducts = products.filter(
            product => product.category_id === activeCategorie
        );

        setFilterdProducts(newFilteredProducts);
    }, [products, activeCategorie]);
    return (
        <Container>
            <Banner>
                <h1>O MELHOR</h1>
                <br />
                <h1>HAMBURGUER</h1>
                <br />
                <h1>ESTÁ AQUI!</h1>
                <span>Esse cardápio está irrestível!</span>
                <br />
            </Banner>

            <CategorieMenu>
                {categories.map((categorie) => {
                    return (
                        <CategorieButton
                            $isActiveCategorie={categorie.id === activeCategorie}
                            key={categorie.id}
                            onClick={() => {
                                navigate({
                                    pathname: '/cardapio',
                                    search: `?categoria=${categorie.id}`,
                                },
                                    {
                                        //aqui vai nos permitir alterar a url e injetar a url que definimos acima!
                                        replace: true
                                    },
                                )
                                setActiveCategorie(categorie.id)
                            }}
                        >
                            {categorie.name}
                        </CategorieButton>
                    )
                })}
            </CategorieMenu>

            <ProductsContainer>
                {products.map((product) => (
                    <CardProduct
                        key={product.id}
                        product={product}
                    />
                ))}
            </ProductsContainer>
        </Container >
    )
}
