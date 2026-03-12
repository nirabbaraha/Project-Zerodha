import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-light border-bottom">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <img src="/media/images/logo.svg" alt="" style={{ width: "30%" }} />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-end mx-5 maintainULthing"
            id="navbarSupportedContent"
            style={{ display: "flex", gap: "3rem" }}
          >
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 maintainUl">

              <li className="nav-item navigatorItem">
                <Link className="nav-link active" to="/signup">Signup</Link>
              </li>

              <li className="nav-item navigatorItem">
                <Link className="nav-link active" to="/about">About</Link>
              </li>

              <li className="nav-item navigatorItem">
                <Link className="nav-link active" to="/product">Product</Link>
              </li>

              <li className="nav-item navigatorItem">
                <Link className="nav-link active" to="/pricing">Pricing</Link>
              </li>

              <li className="nav-item navigatorItem">
                <Link className="nav-link active" to="/support">Support</Link>
              </li>

              <li className="nav-item d-flex align-items-center mx-3 navigatorItem">
                <Link to="#">
                  <i className="fa-solid fa-bars"></i>
                </Link>
              </li>

            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;