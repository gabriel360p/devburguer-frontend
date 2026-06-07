import styled from 'styled-components'
import BannerHome from '../../assets/image-cardapio.svg'
import Pattern from './../../assets/pattern.svg'
import { Link } from 'react-router-dom';



export const Banner = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    background:url('${BannerHome}');
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
    height: 480px;
    background-color: rgba(0,0,0,0.5);

    h1{
        font-family: ${props => props.theme.roadRageFont};
        font-size:4.5rem;
        color: aliceblue;
        line-height: 4.5rem;
        position:relative;
        left: 20%;
    } 
    span{
        position:relative;
        left: 20%;
        display: block;
        font-size:1rem;
        color: aliceblue;
    }
`


export const Container = styled.div`
 background: linear-gradient(
        rgba(255,255,255,0.5),
        rgba(255,255,255,0.5)
        ),
          url('${Pattern}');
          
          background-repeat: repeat;
`
export const ProductsContainer = styled.section`
    height: 100%;   
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    padding:40px 90px;
    gap:60px;
    align-items: center;
    justify-items: center;
`
export const CategorieMenu = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    gap: 0.8rem;
    margin-top: 30px;
`

export const CategorieButton = styled(Link)`
    text-decoration:none;
    cursor: pointer;
    background: none;
    font-weight:  ${props => props.$isActiveCategorie ? 500 : 300};
    color: #9758AB;
    font-size:1.2rem;
    border-bottom: ${props => props.$isActiveCategorie ? '3px solid #9758AB' : 'none'} ;


`
