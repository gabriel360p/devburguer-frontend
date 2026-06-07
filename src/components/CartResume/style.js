import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    justify-content: space-between;
    background-color:white;
    flex-direction: column      ;
    border-radius: 20px;

    *{
        color:${({ theme }) => theme.secondBlack};
        font-weight: 500;
    }

    Button{
        color: ${({ theme }) => theme.white};
        margin-top: 20px;
    }

    .container-top{
        display: grid;
        grid-gap:10px 50%;

        grid-template-areas:
            'title title'
            'items items-price'
            'delivery-tax delivery-tax-price'
            'total total-value'
        ;
    .title{
        grid-area: title;
        font-size: 20px;
        font-weight: 700;
        margin-bottom: 20px;
        background-color: ${props => props.theme.secondBlack};
        color:white;
        padding: 15px;
        text-align: center;
        border-top-right-radius:20px;
        border-top-left-radius:20px;
    }
    .items{
        grid-area: items;
        padding-left: 15px;
    }
    .items-price{
        grid-area: items-price;
        padding-left: 15px;
    }
    .delivery-tax{
        grid-area: delivery-tax;
        padding-left: 15px;

    }
    .delivery-tax-price{
        grid-area: delivery-tax-price;
        padding-left: 15px;
    }

    }

    .container-buttom{
        display:flex ;
        width: 100%;
        flex-direction: row; 
        justify-content: space-between;
    }

    .total{
    
    padding-left: 15px;
    font-weight: 700;
    }
    .total-value{
        
        padding-left: 15px;
        font-weight: 700;
    }
`
