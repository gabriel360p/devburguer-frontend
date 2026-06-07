import { Container, HeaderLink, LogoutLink, LinkContainer, Navigation, Options, Profile, Content } from './styles.js'
import { useUser } from '../../hooks/UserContext'
import { UserCircle, ShoppingCartIcon } from '@phosphor-icons/react'
import { useNavigate, useResolvedPath } from 'react-router-dom';

export function Header() {
    const { userInfo, logout } = useUser();

    const navigate = useNavigate();

    //mostra a rota que estamos atualmente:
    const { pathname } = useResolvedPath();

    return (
        <Container>
            <Content>
                <Navigation>
                    <div>
                        <HeaderLink to='/' $isActive={pathname === '/'}>Home</HeaderLink>
                        <hr />
                        <HeaderLink to='/cardapio' $isActive={pathname === 'cardapio'}>Cardápio</HeaderLink>
                    </div>
                </Navigation>
                <Options>
                    <Profile>
                        <UserCircle color='white' size={24} />
                        <div>
                            <p>Olá, <span>{userInfo.name}</span></p>
                            <LogoutLink onClick={() => {
                                logout()
                                navigate('/login')
                            }}>Sair</LogoutLink>
                        </div>
                    </Profile>
                    <LinkContainer>

                        <ShoppingCartIcon color='white' size={24} />

                        <HeaderLink to={'/carrinho'}>Carrinho</HeaderLink>
                    </LinkContainer>
                </Options>
            </Content>
        </Container>
    )
}

