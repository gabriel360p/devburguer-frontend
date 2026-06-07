import { Outlet } from 'react-router-dom';
import { Header, Footer } from '../../components';

export default function UserLayout() {
    return (
        <>
            <Header />
            {/*O Outlet é onde as rotas filhas serão renderizadas */}
            <Outlet />
            <Footer />
        </>
    );
}