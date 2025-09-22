import { combineReducers } from ;
import { reducerCart } from "./reducerCart";

export const rootReducer = combineReducers({
    cart: reducerCart
})
