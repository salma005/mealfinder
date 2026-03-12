import React, { useState } from "react"

const SearchBar = ({ onSearch }) => {

  const [text, setText] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(text)// sends the search query to the parent component to fetch meals
  }

  return (
    <form
      className="d-flex justify-content-center my-4"
      onSubmit={handleSubmit}
    >

      <input
        className="form-control w-50"
        placeholder="Search meals"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className="btn btn-warning ms-2">
        Search
      </button>

    </form>
  )
}

export default SearchBar