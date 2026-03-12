import React from "react"
import { Link } from "react-router-dom"

const MealCard = ({ meal }) => {

  return (
    <div className="col-md-3 mb-4">
         {/* Navigates to the meal details page using meal ID */}

      <Link to={`/meal/${meal.idMeal}`}>

        <div className="card">

          <img
            src={meal.strMealThumb}
            className="card-img-top"
          />

          <div className="card-body text-center">
            <h6>{meal.strMeal}</h6>
          </div>

        </div>

      </Link>

    </div>
  )
}

export default MealCard