import React, { useState } from "react"
import { NavLink, useNavigate, useLocation } from "react-router-dom"

export default function Navbar() {
  const [search, setSearch] = useState("")
  const navigate = useNavigate()
  const location = useLocation()

  const params = new URLSearchParams(location.search)
  const currentQ = (params.get("q") || "").toLowerCase()
  const language = params.get("lang") || "hi"   // DEFAULT = Hindi

  function handleSubmit(e) {
    e.preventDefault()
    const term = search.trim()

    if (term) navigate(`/?q=${term}&lang=${language}`)
    else navigate(`/?q=&lang=${language}`)

    setSearch("")
  }

  function isActiveCategory(cat) {
    return (cat || "").toLowerCase() === currentQ
  }

  function changeLanguage(lang) {
    params.set("lang", lang)
    navigate(`/?${params.toString()}`)
  }

  return (
    <nav className="navbar navbar-expand-lg background shadow-sm sticky-top">
      <div className="container-fluid">

        <NavLink className="navbar-brand text-light fw-bold" to="/">
          NewsStrom
        </NavLink>

        <button
          className="navbar-toggler text-light"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <NavLink
                to={`/?q=&lang=${language}`}
                className={isActiveCategory("") ? "nav-link nav-active" : "nav-link text-light"}
              >
                All
              </NavLink>
            </li>

            {["politics", "crime", "science", "technology", "entertainment", "sports"].map((cat) => (
              <li className="nav-item" key={cat}>
                <NavLink
                  to={`/?q=${cat}&lang=${language}`}
                  className={isActiveCategory(cat) ? "nav-link nav-active" : "nav-link text-light"}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </NavLink>
              </li>
            ))}

            {/* Dropdown */}
            <li className="nav-item dropdown">
              <span className="nav-link dropdown-toggle text-light" data-bs-toggle="dropdown">
                Other
              </span>

              <ul className="dropdown-menu theme-dropdown">

                {["cricket", "economics", "international", "india"].map((cat) => (
                  <li key={cat}>
                    <NavLink
                      to={`/?q=${cat}&lang=${language}`}
                      className={isActiveCategory(cat)
                        ? "dropdown-item nav-active-dropdown"
                        : "dropdown-item"}
                    >
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>
          </ul>

          {/* Language Selector */}
          <div className="d-flex me-3">
            <select
              className="form-select form-select-sm lang-select"
              value={language}
              onChange={(e) => changeLanguage(e.target.value)}
            >
              <option value="hi">Hindi</option>
              <option value="en">English</option>
            </select>
          </div>

          {/* Search Bar */}
          <form className="d-flex" onSubmit={handleSubmit}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search news..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="btn btn-outline-light" type="submit">Search</button>
          </form>

        </div>
      </div>
    </nav>
  )
}
