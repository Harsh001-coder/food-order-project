import React,{useState, useContext} from 'react'
import classes from './Cart.module.css'
import Modal from '../UI/Modal'
import cartContext from '../../store/Cart-context'
import CartItem from './CartItem'
import FormOrder from './FormOrder'


const Cart = (props) => {
    const cartCtx = useContext(cartContext)
    const totalAmount = `$${cartCtx.totalAmount.toFixed(2)}`
    // const hasItems = cartCtx.items.length > 0

    const cartItemAddHandler = (item) =>{
        cartCtx.addItem({
            ...item, 
            quantity : 1
        })
    }

    const cartItemRemoveHandler = (id) =>{
        cartCtx.removeItem(id)
    }
    const cartItems = (
        <ul className={classes['cart-items']} >
            {cartCtx.items.map((item)=>(
                <CartItem
                key={item.id}
                
                name={item.name}
                quantity={item.quantity}
                price={item.price}
                onRemove={cartItemRemoveHandler.bind(null, item.id)}
                onAdd={cartItemAddHandler.bind(null, item)}
                />
            ))}
        </ul>
    )

    let mealItems = cartCtx.items.map((fireMeal)=>({
       name: fireMeal.name,
       quantity: fireMeal.quantity,
       totalPrice : fireMeal.price * fireMeal.quantity
}))

    const [isOrderFormVisible, setIsOrderFormVisible] = useState(false)

    const showFormHandler = () =>{
        setIsOrderFormVisible(true)
    }

    const closeFormHandler = () =>{
        setIsOrderFormVisible(false)
    }

    const hasItem = cartCtx.items.length > 0

//   return (
//    <Modal onClose={props.onClose}>
//     {cartItems}
//     <div className={classes.total}>
//         <span>Total Amount</span>
//         <span>{totalAmount}</span>
//     </div>
//     <div className={classes.actions}>
//         <button className={classes['button--alt']} onClick={props.onClose}>Close</button>
//         <button className={classes.button} onClick={showFormHandler}>Order</button>
//     </div>
//   {isOrderFormVisible && <FormOrder onClose={closeFormHandler}/>}
//     </Modal>
//   )
 return (
        <Modal onClose={props.onClose}>

            {!isOrderFormVisible && (
                <>
                    {cartItems}
                    <div className={classes.total}>
                        <span>Total Amount</span>
                        <span>{totalAmount}</span>
                    </div>
                    <div className={classes.actions}>
                        <button className={classes['button--alt']} onClick={props.onClose}>Close</button>
                       {hasItem && ( <button className={classes.button} onClick={showFormHandler}>Order</button> )}
                    </div> 
                </>
            )}

            {isOrderFormVisible && (
                <FormOrder onClose={closeFormHandler} mealItems={mealItems} />
            )}

        </Modal>
    )
}
export default Cart;

