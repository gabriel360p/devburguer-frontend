import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { Row } from './row';
import { useEffect } from 'react';
import { api } from '../../../services/axios';
import { useState } from 'react';
import { create } from 'axios';
import { orderStatusOptions } from './orderStatusSelect';
import { Filter, FilterOptions } from './styles'

export function Orders() {
    const [rows, setRows] = useState([])
    const [orders, setOrders] = useState([])//BACKUP / Referência
    const [filteredOrders, setFilteredOrders] = useState([])//Valores que aparecem na tela
    const [activeStatus, setActiveStatus] = useState(0)//Valores que aparecem na tela


    useEffect(() => {
        async function loadOrders() {
            const { data } = await api.get('orders')
            setOrders(data)
            setFilteredOrders(data)
        }
        loadOrders()
    }, []);


    function createData(order) {
        // console.log(order._id)
        return {
            name: order.user.name,
            orderId: order._id,
            date: order.createdAt,
            status: order.status,
            products: order.products,
        };
    }

    useEffect(() => {
        const newRows = filteredOrders.map(order => createData(order))
        setRows(newRows)
    }, [filteredOrders])

    function handleStatus(status) {
        //Filtrando pedidos
        if (status.id === 0) {
            setFilteredOrders(orders)
        } else {
            const newOrders = orders.filter(order => order.status === status.value)
            setFilteredOrders(newOrders)
        } setActiveStatus

        setActiveStatus(status.id)
    }

    useEffect(() => {
        //Filtrando pedidos
        if (activeStatus === 0) {
            setFilteredOrders(orders)
        } else {
            const statusIndex = orderStatusOptions.findIndex(item => item.id === activeStatus)

            const newFilteredOrders = orders.filter(order => order.status === orderStatusOptions[statusIndex].value)

            setFilteredOrders(newFilteredOrders)
        }


    }, [orders])

    return (
        <>
            <Filter>
                {orderStatusOptions.map((status) => {

                    return (
                        <FilterOptions key={status.id}
                            $isActiveStatus={activeStatus === status.id}
                            onClick={() => handleStatus(status)}
                        >
                            {status.label}
                        </FilterOptions>
                    )
                })}

            </Filter >

            <TableContainer component={Paper}>
                <Table aria-label="collapsible table">
                    <TableHead>
                        <TableRow>
                            <TableCell />
                            <TableCell>Pedido</TableCell>
                            <TableCell>Cliente</TableCell>
                            {/* <TableCell>Data de pedido</TableCell> */}
                            <TableCell>Status</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows.map((row) => (
                            < Row
                                orders={orders}
                                setOrders={setOrders}
                                key={row.orderId}
                                rows={row} />
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    );
}