import React,{useRef,useState} from 'react'
import classes from './FormOrder.module.css'
import ConfirmOrder from './ConfirmOrder'

const FormOrder = (props) => {
  const enterNameInputRef = useRef()
  const phoneInputRef = useRef()
  const pincodeInputRef = useRef()
  const addressInputRef = useRef()
 
  const[orderConfirm, setOrderConfirm] = useState(false)

   const CloseOrderConfirmHandler = () =>{
    setOrderConfirm(false)
    props.onClose()
   }

  const addDataHandler = async (event) =>{
    event.preventDefault();

   
    const  enterName = enterNameInputRef.current.value
    const enterPhone = phoneInputRef.current.value
    const  enterPincode = pincodeInputRef.current.value
    const  enterAddress = addressInputRef.current.value
    

    // console.log(bioData);

    const  orderData = {
      name : enterName,
      phone : enterPhone,
      pincode : enterPincode,
      address : enterAddress,
      items : props.mealItems
    };

    // console.log(orderData)

    try{
      const response = await fetch('https://food-order-object-default-rtdb.firebaseio.com/orders.json', {
        method : 'POST',
        body : JSON.stringify(orderData),
        headers : {
          'Content-Type' : 'application/json',
        }
      })
     
      console.log("status:", response);
      

      if(!response.ok){
        const err = await response.text();
        console.log('Firebase Error :', err);
        throw new Error('Order failed')
      }
      console.log('Order Store in Firebase ✅', orderData);
      // alert('Your Order is Placed ✅')
      
      enterNameInputRef.current.value = '';
      phoneInputRef.current.value = '';
      pincodeInputRef.current.value = '';
      addressInputRef.current.value = '';
            setOrderConfirm(true)

    }catch(error){
      // alert('Somethings went wrong')
      console.log(error);
    }
  }


  return (
    <React.Fragment>
      {orderConfirm && 
      ( <ConfirmOrder onClose={CloseOrderConfirmHandler}/>
    )}
    {!orderConfirm && (
      <form className={classes.form} onSubmit={addDataHandler} >
        <label className={classes.label}>Name *</label>
        <input className={classes.input} type="text" placeholder="Enter your name" ref={enterNameInputRef} required/>

        <label className={classes.label}>Phone-No. *</label>
        <input className={classes.input} type="number" placeholder="Enter your Phone-no" ref={phoneInputRef} required/>

        <label className={classes.label}>Pincode *</label>
        <input className={classes.input} type="number" placeholder="Pincode" ref={pincodeInputRef} required/>

        <label className={classes.label}>Address *</label>
        <textarea className={classes.textarea} placeholder="Enter your address" ref={addressInputRef} required></textarea>

        <button type="submit" className={classes.button}>Place Order</button>
         <button type="button" className={classes.button} onClick={props.onClose}>Cancel</button>
      </form>
    )}
      
    </React.Fragment>
  )
}

export default FormOrder
