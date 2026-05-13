import React from 'react'
import classes from './Header.module.css'
import meals from '../../assets/Meals.jpg'
import HeaderCartButton from './HeaderCartButton'

const Header = (props) => {
  return (
   <React.Fragment>
    <header className={classes.header}>
        <h1>ReactMeals</h1>
       <HeaderCartButton onShowCart={props.onshowCart}/>
    </header>
    <div className={classes['main-image']}>
        <img src={meals} alt='A table full of meals'/>
    </div>
   </React.Fragment>
  )
}

export default Header