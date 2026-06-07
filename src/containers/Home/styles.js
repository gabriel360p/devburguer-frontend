import styled from 'styled-components'
import BannerHome from '../../assets/banner1.svg'
import Pattern from './../../assets/pattern.svg'

export const Banner = styled.div`
    background:url('${BannerHome}');
    background-size: cover;
    background-position: center;
    height: 480px;

    h1{
        font-family:${props => props.theme.roadRageFont};
        font-size:4.5rem;
        color: aliceblue;
        position:absolute;
        right: 20%;
        top: 20%;
    }
`
export const Container = styled.section`
    background: linear-gradient(
        rgba(255,255,255,0.5),
        rgba(255,255,255,0.5)
        ),
          url('${Pattern}');
          background-repeat: repeat;
`
export const Content = styled.div``