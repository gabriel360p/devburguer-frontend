import { AdminNavLinks } from './navLink'
import Logo from '../../assets/logo.svg'
import { Container, AdminNavLinkContainer, Footer, NavLink } from './styles'
import { SignOutIcon } from '@phosphor-icons/react'
import { useUser } from '../../hooks/UserContext'
import { useResolvedPath } from 'react-router-dom'

export function SideNavAdmin() {
    const { logout } = useUser();
    const { pathname } = useResolvedPath()

    return (

        <Container>
            <img src={Logo} alt="Logo-devburguer" />
            <AdminNavLinkContainer>
                {AdminNavLinks.map(link => {
                    return (
                        <NavLink
                            $isActive={pathname === link.path}
                            key={link.id} to={link.path}>
                            {link.icon}
                            <span>{link.label}</span>
                        </NavLink>
                    )
                })}
            </AdminNavLinkContainer>
            <Footer>
                <NavLink to={'/login'} onClick={() => { logout() }}>
                    <SignOutIcon />
                    <span>Sair</span>
                </NavLink>
            </Footer>
        </Container>
    )
}