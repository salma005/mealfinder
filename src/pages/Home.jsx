import React, { useEffect, useState } from "react"

import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"
import SearchBar from "../components/SearchBar"
import CategoryCard from "../components/CategoryCard"
import MealCard from "../components/MealCard"

import { getCategories, searchMeal } from "../services/api"

const Home = () => {

  const [categories, setCategories] = useState([])
  const [meals, setMeals] = useState([])
  const [showMenu, setShowMenu] = useState(false)

  useEffect(() => {
    fetchCategories()  // Fetches meal categories when the component loads
  }, [])

  const fetchCategories = async () => {
    const res = await getCategories()
    setCategories(res.data.categories)
  }

  const handleSearch = async (name) => {
    const res = await searchMeal(name)
    setMeals(res.data.meals || []) // Updates meal list based on search result
  }

  return (
    <>

      <Navbar toggleMenu={() => setShowMenu(true)} />

      <Sidebar
        categories={categories}
        showMenu={showMenu}
        closeMenu={() => setShowMenu(false)}
      />

      <div className="container">

        <SearchBar onSearch={handleSearch} />

        {meals.length > 0 && (

          <>
            <h3>Meals</h3>

            <div className="row">

              {meals.map(meal => (
                <MealCard key={meal.idMeal} meal={meal} />
              ))}

            </div>
          </>

        )}

        <h3 className="mt-5">Categories</h3>

        <div className="row">

          {categories.map(cat => (
            <CategoryCard key={cat.idCategory} category={cat} />
          ))}

        </div>

      </div>

    </>
  )
}

export default Home