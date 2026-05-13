import React,{useContext} from 'react'
import classes from './HeaderCartButton.module.css'
import CartIcon from '../Cart/CartIcon'
import carContext from '../../store/Cart-context'

const HeaderCartButton = (props) => {
  const cartCtx = useContext(carContext)
  const numberofCartItems = cartCtx.items.reduce((cartNumber,item)=>{
    return cartNumber + item.quantity
  },0)
  return (
   <button className={classes.button} onClick={props.onShowCart}>
    <span className={classes.icon}>
        <CartIcon/>
    </span>
    <span>Your Cart</span>
    <span className={classes.badge}>{numberofCartItems}</span>
   </button>
  )
}

export default HeaderCartButton