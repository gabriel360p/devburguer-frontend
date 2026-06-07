import styled from 'styled-components'
import Select from 'react-select'
export const ProductImg = styled.img`
    height:80px;
    padding:12px;
    border-radius:16;
`

export const StatusSelect = styled(Select)`
    width: 240px;
`

export const Filter = styled.div`
    display: flex;
    justify-content: center;
    margin:28px 0px;
    gap:50px;
`

export const FilterOptions = styled.p`
    cursor:pointer;
    background-color:none;
    border:none;
    color: ${props => props.$isActiveStatus ? props.theme.purple : props.theme.darkGray};
    font-size: 1rem;
    line-height:20px;
`
