import React from "react"
import { Routes, Route } from "react-router-dom"

import Home from "../pages/Home"
import CategoryMeals from "../pages/CategoryMeals"
import MealDetails from "../pages/MealDetails"

const Routing = () => {

  return (

    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/category/:name" element={<CategoryMeals />} />

      <Route path="/meal/:id" element={<MealDetails />} />

    </Routes>

  )
}

export default Routing