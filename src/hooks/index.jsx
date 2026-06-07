import { UserProvider } from "./UserContext";
import { CartProvider } from "./CartContext";

//centralizando os contexts
const AppProvider = ({ children }) => {

    return (

        <UserProvider>
            <CartProvider>{children}</CartProvider>
        </UserProvider>

    );
};

export default AppProvider;