import styled from 'styled-components'

export const Container = styled.div`
    display:flex;
    align-items: center;
    justify-content: center;
    background-color: ${props => props.theme.darkPurple};
    padding-inline:3.4rem;
    width: 100vw;
    height: 50px;
    p{
        color: white;
        font-size: 0.9rem;
        font-weight: 300;
    }
    `
