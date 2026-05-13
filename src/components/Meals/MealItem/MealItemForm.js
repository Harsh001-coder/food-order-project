import React,{ useRef, useState } from 'react'
import Input from '../../UI/Input'
import classes from './MealItemForm.module.css'

const MealItemForm = (props) => {
  const quantityInputRef = useRef();
  const[quantityIsValid, setQuantityIsValid] = useState(true)
  const submitHandler = (event) =>{
    event.preventDefault();

    const enterQuantity = quantityInputRef.current.value

    const enterQuantityNumber = +enterQuantity

    if(enterQuantity.trim().length === 0 || enterQuantityNumber < 1 || enterQuantityNumber > 5){
      setQuantityIsValid(false)
      return;
    }

    console.log(enterQuantityNumber);
    

    props.onAddToCart(enterQuantityNumber)
  }
  return (
   <form className={classes.form} onSubmit={submitHandler}>
   <Input
   label='Amount'
   ref = {quantityInputRef}
   input={{
    id : 'amount_' + props.id,
    type : 'number',
    min : '1',
    max : '5',
    step : '1',
    defaultValue : '1'
   }}
    />
    <button> + Add</button>
    {!quantityIsValid && <p>please enter a valid Quantity between 1 and 5.</p>}
   </form>
  )
}

export default MealItemForm