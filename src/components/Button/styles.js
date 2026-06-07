import styled from "styled-components";

export const ContainerButton = styled.button`
    width: 100%;
    height: 3rem;
    border:none;
    border-radius: 1rem;
    background-color:${({ theme }) => theme.purple};
    font-family: "Road Rage", sans-serif;
    font-size: 1.8rem;
    color:${({ theme }) => theme.white};
    &:hover{
        background-color: ${({ theme }) => theme.secondDarkPurple};
        background-image: url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='5' ry='5' stroke='white' stroke-width='3' stroke-dasharray='6%2c 14' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e");
        border-radius: 5px;
    }
`