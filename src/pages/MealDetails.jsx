import React, { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getMealDetails } from "../services/api"

const MealDetails = () => {

  const { id } = useParams()  // Retrieves meal ID from the URL


  const [meal, setMeal] = useState(null)

  useEffect(() => {
    fetchMeal()
  }, [id])  // Runs again if the meal ID in the URL changes

  const fetchMeal = async () => {
    const res = await getMealDetails(id)
    setMeal(res.data.meals[0])  // Stores the fetched meal details in state
  }

  if (!meal) return <h3 className="text-center mt-5">Loading...</h3> // Shows loading message until API data is received

  return (
    <div className="container mt-4">

      <h2>{meal.strMeal}</h2>

      <img
        src={meal.strMealThumb}
        className="img-fluid my-3"
        style={{ maxWidth: "400px" }}
      />

      <p>
        <strong>Category:</strong> {meal.strCategory}
      </p>

      <p>
        <strong>Instructions:</strong>
      </p>

      <p>{meal.strInstructions}</p>

    </div>
  )
}

export default MealDetails