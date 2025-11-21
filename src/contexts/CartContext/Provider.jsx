import { useEffect, useReducer } from "react"
import CartContext from "./Context"
import cartReducer from "../../pages/ShoppingCart/reducer"

const Provider = ({ children }) => {
    const initState = {
        items: JSON.parse(localStorage.getItem("cart")) || [],
        totalPrice: 0,
        totalQuantity: 0
    };

    const [state, dispatch] = useReducer(cartReducer, initState);

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(state.items));
    }, [state.items]);

    return (
        <CartContext.Provider value={{ state, dispatch }}>
            {children}
        </CartContext.Provider >
    )
}

export default Provider