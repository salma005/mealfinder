import React from "react"

const Navbar = ({ toggleMenu }) => {
  return (
    <nav className="navbar navbar-warning bg-warning px-4">
      <h4 className="text-white">Meal Finder</h4>
      {/* Button to open the sidebar menu */}
      <button
        className="btn btn-light"
        onClick={toggleMenu}
      >
        ☰
      </button>

    </nav>
  )
}

export default Navbar