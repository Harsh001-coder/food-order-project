
// import React, { useEffect, useState } from 'react'
// import classes from './AvailableMeals.module.css'
// import MealItem from './MealItem/MealItem'
// import Card from '../UI/Card'

// const AvailableMeals = () => {
//   const [meals, setMeals] = useState([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState(null)

//   useEffect(() => {
//     async function fetchMeals() {
//       try {
//         const response = await fetch(
//           'https://food-order-object-default-rtdb.firebaseio.com/DUMMY_MEALS.json'
//         )

//         if (!response.ok) {
//           throw new Error('Failed to fetch meals')
//         }

//         const data = await response.json()

//         const loadedMeals = []

//         for (const key in data) {
//           loadedMeals.push({
//             id: key,
//             name: data[key].title,        
//             description: data[key].description,
//             price: data[key].price,
//           })
//         }

//         setMeals(loadedMeals)
//         setIsLoading(false)
//       } catch (err) {
//         setError(err.message)
//         setIsLoading(false)
//       }
//     }

//     fetchMeals()
//   }, [])

//   if (isLoading) {
//     return (
//       <section className={classes.meals}>
//         <p>Loading meals...</p>
//       </section>
//     )
//   }

//   if (error) {
//     return (
//       <section className={classes.meals}>
//         <p>{error}</p>
//       </section>
//     )
//   }

//   const mealsList = meals.map((meal) => (
//     <MealItem
//       key={meal.id}
//       id={meal.id}
//       name={meal.name}
//       description={meal.description}
//       price={meal.price}
//     />
//   ))

//   return (
//     <section className={classes.meals}>
//       <Card>{mealsList}</Card>
//     </section>
//   )
// }

// export default AvailableMeals


import React, { useState } from 'react'
import classes from './AvailableMeals.module.css'
import MealItem from './MealItem/MealItem'
import Card from '../UI/Card'

const DUMMY_MEALS = [
  {
    id: 'm1',
    name: 'Sushi',
    description: 'Finest fish and veggies',
    price: 22.99,
  },
  {
    id: 'm2',
    name: 'Schnitzel',
    description: 'A german specialty!',
    price: 16.5,
  },
  {
    id: 'm3',
    name: 'Barbecue Burger',
    description: 'American, raw, meaty',
    price: 12.99,
  },
  {
    id: 'm4',
    name: 'Green Bowl',
    description: 'Healthy...and green...',
    price: 18.99,
  },
]

const AvailableMeals = () => {
  const [meals] = useState(DUMMY_MEALS)

  const mealsList = meals.map((meal) => (
    <MealItem
      key={meal.id}
      id={meal.id}
      name={meal.name}
      description={meal.description}
      price={meal.price}
    />
  ))

  return (
    <section className={classes.meals}>
      <Card>{mealsList}</Card>
    </section>
  )
}

export default AvailableMeals