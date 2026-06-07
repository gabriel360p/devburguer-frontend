import { Banner, Container, Content } from "./styles";
import { CategorieCarrousel, OffersCarrousel } from "../../components/index";
import { useUser } from "../../hooks/UserContext";
import { useNavigate } from "react-router-dom";
export function Home() {

    console.log('home renderizou')

    return (
        <main>
            <Banner>
                <h1>Seja Bem Vindo!(a)</h1>
            </Banner>
            <Container>
                <Content>
                    <CategorieCarrousel />
                    <OffersCarrousel />
                </Content>
            </Container>
        </main>
    )
}
