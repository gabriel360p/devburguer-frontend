import { Table } from '../index'
import { formatPrice } from '../../utils/FormatPrice';
import { TrashIcon } from '@phosphor-icons/react';
import { Button } from '../index';
import { Container } from './style';
import { toast } from 'react-toastify'
import { useEffect, useState } from 'react';
import { useCart } from '../../hooks/CartContext'
import { api } from '../../services/axios';
import { useNavigate } from 'react-router-dom'
export function CartResume() {
    const { cartProducts, deleteProductInCart, clearCart, increaseProductInCart, decreaseProductInCart } = useCart();
    const [finalPrice, setFinalPrice] = useState(0);
    const [deliveryTax] = useState(500);
    const navigate = useNavigate();

    async function handleFinishOrder() {
        if (cartProducts.length === 0) {
            toast.error('Seu carrinho está vazio!');
            return;
        }

        const orderData = {
            products: cartProducts.map(product => ({
                id: product.id,
                quantity: product.quantity,
                price: product.price,
            })),
        };



        try {
            const { data } = await api.post('/create-payment-intent', orderData);
            //colocando informações do pagamento no state para usar na próxima página, muito legal!
            navigate('/checkout', { state: { clientSecret: data.clientSecret } });
        } catch (error) {
            console.log(error)
            toast.error('Houve um erro ao finalizar seu pedido, tente novamente mais tarde');
        }

    }


    useEffect(() => {
        const sumAllItems = cartProducts?.reduce((acc, product) => {
            return acc + (product.price * product.quantity);
        }, 0)
        setFinalPrice(sumAllItems);
    }, [cartProducts]);

    return (
        <>
            <Container>
                <div className='container-top'>
                    <h2 className='title'>Resumo do pedido</h2>
                    <p className='items'>Itens</p>
                    <p className='items-price'>Valor</p>

                    <p className='delivery-tax'>Taxa de entrega</p>
                    <p className='delivery-tax-price'>{formatPrice(deliveryTax)}</p>
                </div>

                <div className="container-buttom">
                    <p className='total'>Total</p>
                    <p className='total-value'>{formatPrice(finalPrice + deliveryTax)}</p>
                </div>

                <Button onClick={handleFinishOrder}>Finalizar Pedido</Button>
            </Container>
        </>
    )
}