import axios from "axios"

// Base URL for all MealDB API requests
const BASE_URL = "https://www.themealdb.com/api/json/v1/1"

export const getCategories = () =>
  axios.get(`${BASE_URL}/categories.php`)

export const searchMeal = (name) =>
  axios.get(`${BASE_URL}/search.php?s=${name}`)

export const getMealsByCategory = (category) =>
  axios.get(`${BASE_URL}/filter.php?c=${category}`)

export const getMealDetails = (id) =>
  axios.get(`${BASE_URL}/lookup.php?i=${id}`)