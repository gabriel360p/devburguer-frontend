import { ContainerButton } from "./styles";

// usando o  ...props -> faz com que ele pegue as propriedades/informações e jogue dentro da var props(pode ter qualquer nome)
export function CardButton({ ...props }) {
    //precisamos também passar o click!
    return <ContainerButton onClick={props.onClick} type={props.typeButton}><i class="fas fa-shopping-cart"></i></ContainerButton>
}
