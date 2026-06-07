import styled from "styled-components";

export const EmptyCartImg = styled.img`
    width:90px;
    height:80px;
    border-radius:16px;
`

export const EmptyCart = styled.p`
    display:flex;
    align-items: center;
    align-self: center;
    font-size:20px;
    font-weight: bold;
    width:100%;
`

export const ProducImage = styled.img`
    width:90px;
    height:80px;
    border-radius:16px;
`
export const ButtonGroup = styled.div`
    display:flex;
    align-items:center;
    gap:12px;

    button{
        display: flex;
        align-items: center;
        justify-content: center;
        height: 30px;
        width: 30px;
        color:${props => props.theme.white};
        border-radius: 4px;
        background-color:${props => props.theme.purple};
        transition:all 0.4s;
        border:none;


        &:hover{
            background-color:${props => props.theme.secondDarkPurple};
        }
    }
`