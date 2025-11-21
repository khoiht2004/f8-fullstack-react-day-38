const cartReducer = (state, action) => {
    switch (action.type) {
        case "ADD_TO_CART": {
            const existingIndex = state.items.findIndex(
                item => item.id === action.payload.id
            );

            let newItems;
            if (existingIndex >= 0) {
                // Sản phẩm đã có trong cart -> tăng quantity
                newItems = [...state.items];
                newItems[existingIndex].quantity += 1;
            } else {
                // Sản phẩm mới -> thêm vào cart
                newItems = [...state.items, { ...action.payload, quantity: 1 }];
            }

            return {
                ...state,
                items: newItems,
                totalQuantity: state.totalQuantity + 1,
                totalPrice: state.totalPrice + action.payload.price
            };
        }

        case "REMOVE_FROM_CART": {
            const newItems = state.items.filter(item => item.id !== action.payload);
            const removedItem = state.items.find(item => item.id === action.payload);

            return {
                ...state,
                items: newItems,
                totalQuantity: state.totalQuantity - removedItem.quantity,
                totalPrice: state.totalPrice - (removedItem.price * removedItem.quantity)
            };
        }

        case "UPDATE_QUANTITY": {
            const { productId, quantity } = action.payload;
            const itemIndex = state.items.findIndex(item => item.id === productId);

            if (itemIndex === -1) return state;

            const item = state.items[itemIndex];
            const quantityDiff = quantity - item.quantity;

            const newItems = [...state.items];
            newItems[itemIndex] = { ...item, quantity };

            return {
                ...state,
                items: newItems,
                totalQuantity: state.totalQuantity + quantityDiff,
                totalPrice: state.totalPrice + (item.price * quantityDiff)
            };
        }

        case "CLEAR_CART": {
            return {
                items: [],
                totalPrice: 0,
                totalQuantity: 0
            };
        }

        default:
            return state;
    }
};

export default cartReducer;    
