import type { Product } from "../../interface/interface"

const initialState: Product[] = [
    {
        id: 1,
        name: "Pizza",
        quantity: 15,
        price: 30,
    },
    {
        id: 2,
        name: "Hamburger",
        quantity: 10,
        price: 15,
    },
    {
        id: 3,
        name: "Bread",
        quantity: 5,
        price: 20,
    },
    {
        id: 4,
        name: "Cake",
        quantity: 5,
        price: 10,
    }
]

type Action = {
    type: string
    payload: any
}

export const reducerCart = (state = initialState, action: Action) => {
    switch (action.type) {
        // case "ADD":
        //     console.log('payload = ', action.payload)
        //     const cartItem = state.find((e) => e.id === action.payload.id)
        //     if (cartItem) {
        //         cartItem.quantity += action.payload.quantity
        //     } else {
        //         const product = initialState.find((e) => e.id === action.payload.i d)
        //         const newCart = {
        //             id: new Date().getTime(),
        //             name: product?.name ?? '',
        //             price: product?.price ?? 0,
        //             quantity: action.payload.quantity
        //         };
        //         state.push(newCart)
        //     }
        //     return state
        case "ADD": {
            const { id, name, price, quantity } = action.payload;
            const exists = state.find((e) => e.id === id);

            if (exists) {
                return state.map((e) =>
                    e.id === id ? { ...e, quantity: e.quantity + quantity } : e
                );
            } else {
                const newItem = { id, name, price, quantity };
                return [...state, newItem];
            }
        }


        case "DELETE": {
            const { id } = action.payload
            return state.filter(item => item.id !== id)
        }
        default:
            return state
    }
}