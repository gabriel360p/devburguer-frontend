import { Table } from '../index'
import { useCart } from '../../hooks/CartContext'
import { formatPrice } from '../../utils/FormatPrice';
import { ButtonGroup, EmptyCart, EmptyCartImg, ProducImage } from './style'
import { TrashIcon } from '@phosphor-icons/react';
import EmptyCartImage from '../../assets/EmptyCart.png'
export function CartItems() {
    const { cartProducts, deleteProductInCart, clearCart, increaseProductInCart, decreaseProductInCart } = useCart();

    return (
        <div>
            {/* <h1>Carrinho</h1> */}
            <Table.Root>
                <Table.Header>
                    <Table.Tr>
                        <Table.Th>Itens</Table.Th>
                        <Table.Th>Nome</Table.Th>
                        <Table.Th>Preço</Table.Th>
                        <Table.Th>Quantidade</Table.Th>
                        <Table.Th>Total</Table.Th>
                        <Table.Th></Table.Th>
                    </Table.Tr>
                </Table.Header>

                <Table.Body>
                    {!cartProducts?.length ? (
                        <EmptyCart>
                            <EmptyCartImg src={EmptyCartImage} />
                        </EmptyCart>
                    ) : (
                        cartProducts.map(product => (
                            <Table.Tr key={product.id}>
                                <Table.Td>
                                    <ProducImage src={product.url} />
                                </Table.Td>
                                <Table.Td>
                                    {product.name}
                                </Table.Td>
                                <Table.Td>
                                    {formatPrice(product.price)}
                                </Table.Td>
                                <Table.Td>
                                    <ButtonGroup>
                                        <button onClick={() => decreaseProductInCart(product)}>-</button>
                                        {product.quantity}
                                        <button onClick={() => increaseProductInCart(product)}>+</button>
                                    </ButtonGroup>
                                </Table.Td>
                                <Table.Td>
                                    {formatPrice(product.price * product.quantity)}
                                </Table.Td>
                                <Table.Td>
                                    <TrashIcon size={24} onClick={() => deleteProductInCart(product)}></TrashIcon>
                                </Table.Td>
                            </Table.Tr>
                        ))
                    )}
                </Table.Body>

            </Table.Root>
        </div >
    )
}