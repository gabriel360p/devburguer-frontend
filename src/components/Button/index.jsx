import { ContainerButton } from "./styles";
import PropTypes from 'prop-types'

// usando o  ...props -> faz com que ele pegue as propriedades/informações e jogue dentro da var props(pode ter qualquer nome)
export function Button({ ...props }) {
    return <ContainerButton {...props} type={props.typeButton}>{props.children}</ContainerButton>
}
Button.propTypes = {
    //Validação dos dados que são passados para o componente
    children: PropTypes.string,
    type: PropTypes.string,
}