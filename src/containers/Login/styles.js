import styled from 'styled-components';
import BackgroundLogin from './../../assets/background.svg'
import Pattern from './../../assets/pattern.svg'
import { Link as ReactLink } from 'react-router-dom'

export const Container = styled.div`
    display: flex;
    height:100vh;
    width: 100vw;
`

export const LeftContainer = styled.div`
    background: url('${BackgroundLogin}');
    background-size:cover;
    background-position: center;
    height: 100%;
    max-width:50%;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;

    img{
        width: 80%;
    }
`
export const RightContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    max-width:50%;
    
    flex-direction: column;
    background: url('${Pattern}');
    background-color: ${props => props.theme.secondBlack};

    p{
    color:white;
    text-decoration: none;
    font-weight: 700;
    font-style: normal;
    font-size: 1rem;
    }
 
`
export const Title = styled.h2`
    font-family: ${props => props.theme.roadRageFont};
    font-weight: 400;
    text-align: center;
    font-style: normal;
    font-size:2.5rem;
    color:white;

    span{
        color:${props => props.theme.purple};
        font-family: ${props => props.theme.roadRageFont};

    }
`

export const Form = styled.form`
    display:flex;
    flex-direction: column;
    gap: 1rem;
    padding: 1.3rem;
    width: 100%;
    max-width: 400px;
`

export const InputContainer = styled.div`
    display:flex;
    flex-direction: column;
    gap:0.5rem;
    width: 100%;

    input{
        width: 100%;
        border:none;
        height: 3rem;
        border-radius:0.3rem;
        padding: 0 1rem;
    }

    label{
        font-size:1rem;
        font-weight:600;
        color:white;
        font-family: ${props => props.theme.poppinsFont};
        font-style: normal;
    }

    p{
        color:${props => props.theme.darkRed};
        height: 10px;
    }
`
export const Link = styled(ReactLink)`
    text-decoration: none;
    color:white;
`