import { useEffect, useState } from 'react'
import { api } from '../../../services/axios'
import { Container, ImgProduct, EditButton } from './styles'
import { useNavigate } from 'react-router-dom'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { CheckCircleIcon, PencilLineIcon, XCircleIcon } from '@phosphor-icons/react'
import { formatPrice } from '../../../utils/FormatPrice'

export function Products() {
    const [products, setProducts] = useState([])
    const navigate = useNavigate();

    useEffect(() => {
        async function loadProducts() {
            try {
                const { data } = await api.get('products')
                setProducts(data.products)
            } catch (error) {
                console.log(error)
            }

        } loadProducts()
    }, [])

    return (

        <Container>
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ width: 190 }}>Nome</TableCell>
                            <TableCell>Preço</TableCell>
                            <TableCell>Oferta</TableCell>
                            <TableCell>Foto</TableCell>
                            <TableCell>Editar</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {products.map((product) => (
                            <TableRow
                                key={product.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                <TableCell sx={{ width: 190 }} component="th" scope="row"> {product.name}
                                </TableCell>
                                <TableCell>{formatPrice(product.price)}</TableCell>
                                <TableCell>{product.offer ? <CheckCircleIcon color='green' size={20} /> : <XCircleIcon color='red' size={20} />}</TableCell>
                                <TableCell>
                                    <ImgProduct src={product.url} alt={product.name} />
                                </TableCell>
                                <TableCell>
                                    <EditButton
                                        onClick={() => {
                                            navigate('/admin/editar-produto', { state: { product } })

                                        }}

                                    >
                                        <PencilLineIcon size={20} />
                                    </EditButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

        </Container>
    )
}