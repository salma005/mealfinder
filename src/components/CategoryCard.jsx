import React from "react"
import { Link } from "react-router-dom"

const CategoryCard = ({ category }) => {

  return (
    <div className="col-md-3 mb-4">
      {/* Navigates to meals list of the selected category */}

      <Link to={`/category/${category.strCategory}`}>

        <div className="card">
           {/* Displays category image */}

          <img
            src={category.strCategoryThumb}
            className="card-img-top"
          />

          <div className="card-body text-center">
            <h6>{category.strCategory}</h6>
          </div>

        </div>

      </Link>

    </div>
  )
}

export default CategoryCard