import '../styles.css';

import { useEffect, useState } from "react";
import {
    PaymentElement,
    useStripe,
    useElements
} from "@stripe/react-stripe-js";

import { useLocation } from 'react-router-dom'
import { toast } from 'react-toastify';
import { api } from '../../../services/axios';

import { useNavigate } from 'react-router-dom';
import { useCart } from '../../../hooks/CartContext';
export function CheckoutForm() {
    const { cartProducts, deleteProductInCart, clearCart, increaseProductInCart, decreaseProductInCart } = useCart();

    const navigate = useNavigate();
    const stripe = useStripe();
    const elements = useElements();
    const { state: { dpmCheckerLink } } = useLocation();

    const [message, setMessage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) {
            console.error("Falha ao carregar o Stripe.");
            return;
        }

        setIsLoading(true);

        const { error, paymentIntent } = await stripe.confirmPayment({
            elements,
            redirect: "if_required",
        });



        console.log("Payment Intent:", paymentIntent);
        console.log("Error:", error);



        if (error) {
            toast.error("Ocorreu um erro durante o pagamento. Por favor, tente novamente.");
            setMessage(error.message);
        } else if (paymentIntent && paymentIntent.status === "succeeded") {
            toast.success("Pagamento realizado com sucesso!");
            setMessage("Pagamento realizado com sucesso!");
            try {

                const orderData = {
                    products: cartProducts.map(product => ({
                        id: product.id,
                        quantity: product.quantity,
                        price: product.price,
                    })),
                };
                const response = await toast.promise(
                    api.post('/orders',
                        { orderData },
                        { validateStatus: () => true }
                    ),
                    {
                        pending: 'Carregando',
                        success: {
                            render() {
                                setTimeout(() => {
                                    clearCart();
                                    navigate(`/complete?payment_intent_client_secret=${paymentIntent.client_secret}`);
                                }, 2000)
                                return `${'Pedido Confirmado!'}`
                            },
                            // other options
                            icon: "🟢",
                        },

                        error: 'Houve um erro ao finalizar seu pedido, tente novamente mais tarde'
                    }
                )
            } catch (error) {
                console.log(error.errors)
            }
        } else {
            toast.error("Ocorreu um erro grave no pagamento. Por favor, entre em contato com o suporte.");
            //navega para a página 'complete' mesmo em caso de erro grave, para exibir a mensagem de erro
            navigate(`/complete?payment_intent_client_secret=${paymentIntent.client_secret}`); // Redireciona para a página de conclusão, mesmo em caso de erro grave
        }

        setIsLoading(false);
    };

    const paymentElementOptions = {
        layout: "accordion"
    }

    return (
        <div className='checkout-form'>
            <form id="payment-form" onSubmit={handleSubmit}>

                <PaymentElement id="payment-element" options={paymentElementOptions} />
                <button className='button' disabled={isLoading || !stripe || !elements} id="submit">
                    <span id="button-text">
                        {isLoading ? <div className="spinner" id="spinner"></div> : "Pagar Agora"}
                    </span>
                </button>
                {/* Show any error or success messages */}
                {message && <div id="payment-message">{message}</div>}
            </form>
        </div>
    );
}