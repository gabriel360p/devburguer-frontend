import { Elements } from '@stripe/react-stripe-js'
import stripePromise from '../../configs/StripeConfig';
import { useLocation } from 'react-router-dom'
import { CheckoutForm } from '../../components/Stripe/CheckoutForm';
export function Checkout() {
    const { state: { clientSecret } } = useLocation();

    if (!clientSecret) {
        //validando se o clientSecret existe, caso contrário, o usuário pode acessar a página de checkout sem passar pelo processo de finalização do pedido, o que causaria erros no pagamento.
        return toast.error('Ocorreu um erro ao processar o pagamento. Por favor, tente novamente.')
    }

    return (
        <Elements stripe={stripePromise}
            options={{ clientSecret }}
        >
            <CheckoutForm>

            </CheckoutForm>

        </Elements>
    )
}

