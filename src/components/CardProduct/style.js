import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    width: 100%;
    max-width: 800px;
    flex-direction: column;
    padding: 1.2rem;
    border-radius: 0.5rem;
    align-items: center;
    background-color: white;
    margin-top: 1rem;
    cursor: grab;
    box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px;

    div{
        display: flex;
        width: 100%;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;
    }

    p{
        font-size: 1rem;
        color: ${props => props.theme.orange};
        line-height: 1.2rem;
        font-weight: 700;
    }

    strong{
        font-size: 1.2rem;
        color: ${props => props.theme.black};
        font-weight: 800;
    }
`

export const CardImage = styled.img`
    position: relative;
    height: 100px;
    top:-60px;
`