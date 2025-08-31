import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg py-3 sticky-top  bg-main ">
        <div className="container">
          <NavLink
            className="navbar-brand text-white fs-1 fw-bolder m-0 p-0 "
            to="/"
          >
            Start Framework
          </NavLink>
          <button
            className="navbar-toggler bg-white "
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mt-3 mt-lg-0 gap-3  mb-lg-0">
              <li className="nav-item">
                <NavLink
                  className="nav-link p-2 text-white  fw-bold text-uppercase"
                  aria-current="page"
                  to="/"
                >
                  About
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className="nav-link p-2 text-white  fw-bold text-uppercase"
                  aria-current="page"
                  to="/portfolio"
                >
                  portfolio
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className="nav-link p-2 text-white  fw-bold text-uppercase"
                  aria-current="page"
                  to="/contact"
                >
                  contact
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
