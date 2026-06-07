import styled from 'styled-components'
import Texture from '../../assets/texture.svg'
import Pattern from '../../assets/pattern.svg'

export const Container = styled.div`
    width: 100%;
    min-height: 100vh;

    background: linear-gradient(
        rgba(255,255,255,0.5),
        rgba(255,255,255,0.5)
        ),
            url('${Pattern}');
    background-repeat: repeat;
    background-size: cover;
    background-position: center;
`

export const Banner = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    background:url('${Texture}');
    background-size: cover;
    background-position: center;
    max-height: 180px;
    padding-top: 1rem;
`

export const Logo = styled.img`
    height: 130px;
`
export const Title = styled.h1`
    font-size: 2rem ;
    font-weight:800;
    padding-bottom: 0.7rem;
    color:${props => props.theme.green};
    text-align:center;
    position:relative;
    &::after{
        position:absolute;
        content:'';
        width: 56px;
        height:4px;
        background-color:${props => props.theme.green};
        bottom:0%;
        left: calc(50% + -28px);
    }
`
export const Content = styled.div`
    display: grid;
    grid-template-columns:1fr 25%;
    width: 100%;
    max-width:1280px;
    padding: 40px;
    margin:0 auto;
    gap:20px;
`