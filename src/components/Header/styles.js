import styled from 'styled-components'
import { Link } from 'react-router-dom'

export const Container = styled.div`
    background-color: #1F1F1F;
    padding-inline:3.4rem;
    `

export const Content = styled.div`
    display:flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    max-width: 1280px;
    margin: 0 auto;
`

export const Navigation = styled.nav`
    display: flex;
    align-items: center;
    justify-content: center;
    height: 72px;
    div{
        display: flex;
        align-items: center;
        justify-content: center;
        gap:1.2rem
    };

    hr{
        height: 1.7rem;
        border:1px solid;
    }
`

export const HeaderLink = styled(Link)`
    text-decoration: none;
    color:white;
    font-size: 0.9rem;
    transition: color 200ms;
    color: ${props => props.$isActive ? props.theme.purple : props.theme.white};

    &:hover{
        color: ${props => props.theme.purple};
    }
`

export const Options = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap:3.8rem
`

export const Profile = styled.div`
    display: flex;
    align-items: center;
    gap:0.7rem;
    font-size:0.8rem;

    p{
        color:white;
        line-height: 90%;
        font-weight: 300;
    }
    span{
        font-weight: 700;
        color: #9758a6;
    }

`


export const LogoutLink = styled.button`
    color:${props => props.theme.red};
    text-decoration:none;
    border:none;
    font-weight:700;
    background-color: transparent;
`

export const LinkContainer = styled.div`
    display:flex;
    align-items: center;
    gap:0.6rem;
`

