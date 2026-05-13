import React from 'react';
import classes from './ConfirmOrder.module.css'

const OrderConfirm = (props) => {

  return (
    <div className={classes.backdrop}>
      <div className={classes.modal}>
        <h2>✅ Order Confirmed</h2>
        <p>Your order has been confirmed.</p>
        <p>We’ll deliver it soon 🚀</p>

        <button onClick={props.onClose}>Close</button>
      </div>
    </div>
  );
};

export default OrderConfirm;
