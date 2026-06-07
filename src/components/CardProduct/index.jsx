import { Container, CardImage } from './style.js';
import { CardButton } from '../CardButton/index.jsx'
import propTypes from 'prop-types';
import { useCart } from '../../hooks/CartContext.jsx';
import { formatPrice } from '../../utils/FormatPrice.js';
export function CardProduct({ product }) {
    const { putProductInCart } = useCart();


    return (
        <Container>
            <CardImage src={product.url} alt={product.name} />
            <div>
                <p>{product.name}</p>
                <strong>{product.description}</strong>
                <span>{formatPrice(product.price)}</span>
            </div>
            <CardButton onClick={() => putProductInCart(product)}>
            </CardButton>
        </Container>
    )
}
CardProduct.propTypes = {
    product: propTypes.shape({
        url: propTypes.string.isRequired,
    }).isRequired
}