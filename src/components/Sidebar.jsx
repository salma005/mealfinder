import React from "react"
import { Link } from "react-router-dom"

const Sidebar = ({ categories, showMenu, closeMenu }) => {

  return (
    <div
      style={{
        position: "fixed",
        right: showMenu ? "0" : "-250px",//toggle sidebar visibility based on showmenu state
        top: "0",
        width: "250px",
        height: "100%",
        background: "#fff",
        padding: "20px",
        transition: "0.3s",
        boxShadow: "0 0 10px gray",
        zIndex: "1000"
      }}
    >
{/*button to close side bar menu*/}
      <button
        className="btn btn-danger mb-3"
        onClick={closeMenu}
      >
        X
      </button>

      <h5>Categories</h5>

      {categories.map(cat => (

        <div key={cat.idCategory} className="mb-2">

          <Link
            to={`/category/${cat.strCategory}`}
            onClick={closeMenu}
          >
            {cat.strCategory}
          </Link>

        </div>

      ))}

    </div>
  )
}

export default Sidebar