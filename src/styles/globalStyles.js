import { createGlobalStyle } from 'styled-components';
import 'react-toastify/dist/ReactToastify.css';
const globalStyles = createGlobalStyle`
*{
    padding:0px;
    margin:0px;
    box-sizing: border-box;
    outline:none;
    font-family: ${props => props.theme.poppinsFont};

}

button,a{
    cursor: pointer;
}

#root{
    height: 100vh;
}
`

export default globalStyles;