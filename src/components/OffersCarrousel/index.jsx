import { useEffect, useState } from 'react'
import { api } from '../../services/axios.js'
// import Carousel from 'react-multi-carousel';

import CarouselLib from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
const Carousel = CarouselLib?.default ?? CarouselLib;

import { Container, Title } from './styles.js';
import { CardProduct } from '../CardProduct/index.jsx';

export function OffersCarrousel() {
    const [products, setProducts] = useState([])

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
        async function loadProducts() {
            const response = await (await api.get('/products')).data.products
            const onlyOffers = response.filter(product => product.offer)
            setProducts(onlyOffers);
        }
        loadProducts()
    }, [])


    return (
        <Container>
            <Title>Ofertas do dia</Title>
            <Carousel
                responsive={responsive}
                autoPlay={true}
                autoPlaySpeed={3000}
                pauseOnHover={true}
                infinite={true}
                partialVisible={false}
                itemClass='carousel-item'
            >
                {products.map(product => (
                    <CardProduct product={product} key={product.id} />
                ))}
            </Carousel>
        </Container>
    )
}
