import styled from "styled-components";

export const ContainerButton = styled.button`
    width: 90%;
    height: 2.5rem;
    border:none;
    border-radius: 1rem;
    background-color:${({ theme }) => theme.purple};
    font-family: "Road Rage", sans-serif;
    font-size: 1.8rem;
    color:${({ theme }) => theme.white};
    &:hover{
        background-color: ${({ theme }) => theme.secondDarkPurple};
        border-radius: 5px;
    }
`