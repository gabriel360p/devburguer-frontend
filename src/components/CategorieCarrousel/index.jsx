import { useEffect, useState } from 'react'
import { api } from '../../services/axios.js'
// import Carousel from 'react-multi-carousel';

import CarouselLib from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
const Carousel = CarouselLib?.default ?? CarouselLib;

import { Container, ContainerItems, Title, CategorieButton } from './styles.js';
import { useNavigate } from 'react-router-dom';

export function CategorieCarrousel() {
    const [categories, setCategories] = useState([])
    const navigate = useNavigate();

    const responsive = {
        superLargeDesktop: {
            breakpoint: { max: 4000, min: 3000 }, items: 4
        },
        desktop: {
            breakpoint: { max: 3000, min: 1280 }, items: 4
        },
        tablet: {
            breakpoint: { max: 1280, min: 690 }, items: 3
        },
        mobile: {
            breakpoint: { max: 690, min: 0 }, items: 2
        },
    }
    useEffect(() => {
        async function loadCategories() {
            const response = await (await api.get('/categories')).data.categories
            setCategories(response);
        }
        loadCategories()
    }, [])


    return (
        <Container>
            <Title>Categorias</Title>
            <Carousel
                responsive={responsive}
                infinite={true}
                partialVisible={false}
                autoPlay={true}
                autoPlaySpeed={3000}
                pauseOnHover={true}
                itemClass='carousel-item'
            >
                {categories.map(categorie => (

                    <ContainerItems imageURL={categorie.url} key={categorie.id}>
                        <CategorieButton
                            onClick={() => {
                                navigate({
                                    pathname: '/cardapio',
                                    search: `?categoria=${categorie.id}`
                                },
                                    { replace: true }
                                )
                            }}
                        >
                            {categorie.name}
                        </CategorieButton>
                    </ContainerItems>

                ))}
            </Carousel>
        </Container>
    )
}
