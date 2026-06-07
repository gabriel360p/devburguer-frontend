import { createBrowserRouter, Routes, Route } from 'react-router-dom'

import '../containers/index'

import { Cart, Home, Login, Register, Cardapio, CompletePayment, Checkout, Orders, Products, NewProduct, EditProduct } from '../containers/';
import UserLayout from '../layouts/UserLayout';
import AdminLayout from '../layouts/AdminLayout';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';

//maneira 2 de fazer a rota, usando o Routes e Route, a gente usa assim quando quer ter um layout padrão (outlet)
//Uma maneira muito mais profissional de fazer as rotas, usando o Outlet para renderizar as rotas filhas, e assim ter um layout padrão para todas as páginas, sem precisar repetir o Header e Footer em todas as páginas
export function Router() {
    return (
        <Routes>
            <Route path='/cadastro' element={<Register />} />
            <Route path='/login' element={<Login />} />

            {/* Inserindo o outlet */}
            <Route path='/' element={<UserLayout />}>
                <Route path='/' element={<Home />} />
                <Route path='/cardapio' element={<Cardapio />} />
                <Route path='/complete' element={<CompletePayment />} />
                <Route path='/checkout' element={<Checkout />} />
                <Route path='/carrinho' element={<Cart />} />
            </Route >

            <Route path='/admin' element={<AdminLayout />}>
                {/* Aqui dentro vão as rotas que só o admin pode acessar */}
                <Route path='/admin/pedidos' element={<Orders />} />
                <Route path='/admin/produtos' element={<Products />} />
                <Route path='/admin/novo-produto' element={<NewProduct />} />
                <Route path='/admin/editar-produto' element={<EditProduct />} />
            </Route >


        </Routes >
    )
}

//maneira 1 de fazer a rota, usando o createBrowserRouter
// export const routesApp = createBrowserRouter([
//     {
//         path: '/',
//         element: (
//             <>
//                 <Header />
//                 <Home />
//                 <Footer />
//             </>
//         )


//     },
//     {
//         path: '/carrinho',
//         element: <Cart />
//     },
//     {
//         path: '/cadastro',
//         element: <Register />
//     },
//     {
//         path: '/login',
//         element: <Login />
//     },
//     {
//         path: '/cardapio',
//         element: <Cardapio />
//     },
//     {
//         path: '/complete',
//         element: <CompletePayment />
//     },
//     {
//         path: '/checkout',
//         element: <Checkout />
//     },
// ]);