import styled from "styled-components";
import { Link } from 'react-router-dom'

export const Container = styled.div`
    padding: 2rem;

    .carousel-item{
        padding-right: 40px;
    }
`
export const Title = styled.h2`
    font-size:2rem;
    font-weight: 500;
    color:${props => props.theme.purple};
    padding-bottom: 12px ;
    text-align: center;
    position:relative;
    margin-bottom: 30px;
    &::after{
        //conteúdo que eu quero adicionar depois do elemento (h2 nesse caso)
       content:''; 
       position:absolute;
       width: 56px;
       background-color: ${props => props.theme.purple};
       bottom: 0;
       height: 4px;
       left: calc(50% - 28px);
    }
`
export const ContainerItems = styled.div`
    background: url('${(props) => props.imageURL}');
    cursor: grab;
    background-position:center;
    background-size: cover;
    background-repeat: no-repeat;
    height: 250px;
    padding: 20px 10px;
    width: 100%;
    border-radius: 0.8rem;
`

export const CategorieButton = styled(Link)`
    position:relative;
    top:70%;
    left: 10%;
    color:white;
    background-color: rgba(0,0,0,0.7);
    border-radius: 0.8rem;
    display: inline;
    font-weight: 500;
    padding: 1px 5px;
    text-decoration:none;

    &:hover{
    background-color:  ${props => props.theme.purple};
    }
`