import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'


export default function Navbar() {
  let [search,setSearch]=useState("")
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary background sticky-top"> {/*background ic user defined class*/}

        <div className="container-fluid">
          <button className="navbar-toggler text-light" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="material-symbols-outlined">menu</span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item"><NavLink className="nav-link text-light" to="/?q=" >All</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link text-light" to="/?q=politics">Politics</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link text-light" to="/?q=crime">Crime</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link text-light" to="/?q=science">Science</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link text-light" to="/?q=technology">Technology</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link text-light" to="/?q=entertainment">Entertainment</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link text-light" to="/?q=sports">Sports</NavLink></li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle text-light" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Other
                </a>
                <ul className="dropdown-menu">
                  <li><NavLink className="dropdown-item" to="/?q=cricket">Cricket</NavLink></li>
                  <li><NavLink className="dropdown-item" to="/?q=economics">Economics</NavLink></li>
                  <li><NavLink className="dropdown-item" to="/?q=international">International</NavLink></li>
                  <li><NavLink className="dropdown-item" to="/?q=india">India</NavLink></li>
                </ul>
              </li>
              {/* <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle text-light" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Languages
                </a>
                <ul className="dropdown-menu">
                  <li><button className="dropdown-item" >Hindi</button></li>
                  <li><button className="dropdown-item" >English</button></li>
                </ul>
              </li> */}
            </ul>
            {/* <form className="d-flex" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button className="btn btn-outline-success" type="submit">
                Search
              </button>
            </form> */}

          </div>
        </div>
      </nav>
    </>
  )
}
