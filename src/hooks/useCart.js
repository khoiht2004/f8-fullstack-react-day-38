import { useContext } from "react"
import CartContext from "../contexts/CartContext/Context"

function useCart() {
    const context = useContext(CartContext);

    if (context === undefined) {
        throw new Error("Lỗi rồi lượm ơi ")
    }

    return context;
}

export default useCart