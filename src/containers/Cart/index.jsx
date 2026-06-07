import { Banner, Container, Content, Logo, Title } from "./styles";
import LogoDevBurguer from './../../assets/logo.svg'
import { CartItems, CartResume } from "../../components/";


export function Cart() {

    return (
        <Container>

            <Banner>
                <Logo src={LogoDevBurguer}></Logo>
            </Banner>

            <Title>Checkout - Pedido</Title>

            <Content>
                <CartItems />
                <CartResume />
            </Content>

        </Container>
    )
}
