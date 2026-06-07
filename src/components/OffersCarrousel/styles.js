import styled from "styled-components";

export const Container = styled.div`
    overflow-x: hidden;
    padding: 2rem;  
    .react-multi-carousel-list{
        overflow: visible;
    }

    .carousel-item{
        padding-right: 40px;
    }
`
export const Title = styled.h2`
    font-size:2rem;
    font-weight: 500;
    color:${props => props.theme.green};
    padding-top: 12px ;
    text-align: center;
    position:relative;
    margin-bottom: 30px;

    &::after{
        //conteúdo que eu quero adicionar depois do elemento (h2 nesse caso)
       content:''; 
       position:absolute;
       width: 56px;
       background-color:${props => props.theme.green};
       bottom: 0;
       height: 4px;
       left: calc(50% - 28px);
    }
`