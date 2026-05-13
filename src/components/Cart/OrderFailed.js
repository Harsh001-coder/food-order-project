import React from 'react';
import classes from './ConfirmOrder.module.css';

const OrderFailed = (props) => {
  return (
    <div className={classes.backdrop}>
      <div className={classes.modal}>
        <h2>❌ Order Failed</h2>
        <p>Something went wrong while placing your order.</p>
        <p>Please try again later 🙏</p>

        <button onClick={props.onClose}>Close</button>
      </div>
    </div>
  );
};

export default OrderFailed;
