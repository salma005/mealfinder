import React, { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getMealsByCategory } from "../services/api"
import MealCard from "../components/MealCard"

const CategoryMeals = () => {

  const { name } = useParams() // Gets category name from the URL parameter

  const [meals, setMeals] = useState([])

  useEffect(() => {
    fetchMeals()
  }, [name])

  const fetchMeals = async () => {
    const res = await getMealsByCategory(name)
    setMeals(res.data.meals)
  }

  return (
    <div className="container mt-4">

      <h3>{name} Meals</h3>

      <div className="row">

        {meals?.map(meal => (
          <MealCard key={meal.idMeal} meal={meal} /> // Displays meals using MealCard component
        ))}

      </div>

    </div>
  )
}
export default CategoryMeals