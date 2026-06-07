import { Outlet } from 'react-router-dom';
import { Header, Footer } from '../../components';
import { Navigate } from 'react-router-dom'
import { SideNavAdmin } from '../../components'

import { Container } from './styles';

export default function AdminLayout() {
    const user = JSON.parse(localStorage.getItem('devburguer:userData'))
    return user.admin ? (
        // {/* Se o user for admin, ele vai carregar a página de admin e o component que é a barra lateral do admin */}
        < Container >
            <SideNavAdmin />

            <main>
                <section>
                    <Outlet />
                </section>
            </main>
        </ Container>


        // Se o user não for admin, ele vai ser redirecionado para a página inicial
    ) : <Navigate to='/' />
}