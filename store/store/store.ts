import { createStore } from "redux";
import { rootReducer } from "../reducer/rootReducer";

const STORAGE_KEY= "ShoppingCart"
function loadState(){
    try{
        let raw=localStorage.getItem(STORAGE_KEY)
        if(!raw){
            return undefined
        }
        return JSON.parse(raw)
    }catch {
        return undefined
    }
}
function saveState(state:any) {
    try {
        let toSave={cart: state.cart}
        localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave))
    }catch {}
}
const preload=loadState()
export const store = createStore(rootReducer, preload)

// state doi thi luu lai
store.subscribe(()=> saveState(store.getState()))