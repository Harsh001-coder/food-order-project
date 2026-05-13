import React, { useReducer} from 'react'
import CartContext from './Cart-context'

const defaultCartState ={
    items : [],
    totalAmount : 0
}

const cartReducer = (state, action) =>{
    if(action.type === 'ADD'){
       const upddatedTotalAmount = state.totalAmount + action.item.price * action.item.quantity

       const existingCartItemIndex = state.items.findIndex(
        (item) => item.id === action.item.id
       )   // findIndex hume Index Nikal kr dega.
       const existingCartItem = state.items[existingCartItemIndex]
       let updatedItems;
       if(existingCartItem){
       const updatedItem = {
    ...existingCartItem,
    quantity: existingCartItem.quantity + action.item.quantity
}

       updatedItems = [...state.items];
        updatedItems[existingCartItemIndex] =updatedItem
       }else{
        updatedItems = state.items.concat(action.item)
       }
       return{
        items : updatedItems,
        totalAmount : upddatedTotalAmount
       }
    }

    if(action.type === 'REMOVE'){
         const existingCartItemIndex = state.items.findIndex(
        (item) => item.id === action.id
       )

        const existingCartItem = state.items[existingCartItemIndex]
        const upddatedTotalAmount = state.totalAmount - existingCartItem.price;
        let updatedItems;
        if(existingCartItem.quantity === 1){
            updatedItems = state.items.filter(item => item.id !== action.id)
        }else{
            const updatedItem = {
                ...existingCartItem,
                quantity : existingCartItem.quantity - 1
            }
            updatedItems = [...state.items];
            updatedItem[existingCartItem] = updatedItem
        }

        return{
            items : updatedItems,
            totalAmount : upddatedTotalAmount
        }
    }

    return defaultCartState
}

const CartProvider = (props) => {

const[cartState, dispatchCartActions] = useReducer(cartReducer, defaultCartState)

const addItemToCartHandler = (item) =>{
        dispatchCartActions({ type : 'ADD', item : item})
    }

const removeItemFromCartHandler = (id) =>{
        dispatchCartActions({type : 'REMOVE', id : id  })
    }

const cartContext = {
    items: cartState.items,
    totalAmount : cartState.totalAmount,
    addItem : addItemToCartHandler,
    removeItem : removeItemFromCartHandler
}

  return (
   <CartContext.Provider value={cartContext}>
    {props.children}
   </CartContext.Provider>
  )
}

export default CartProvider