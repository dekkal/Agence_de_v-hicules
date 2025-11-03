import React from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "./../assets/logo.gif"
import './../assets/style.scss'
function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="navbar navbar-expand-lg  px-4">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
             <img src={logo}alt="" />
        </Link>

        <div className="collapse navbar-collapse justify-content-end">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link" to="/">Accueil</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/tarifs">Tarifs</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/reservation">Réservation</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>

            {user ? (
              <>
                <li className="nav-item">
                  <span className="nav-link  text-info">
                     {user.name}
                  </span>
                </li>
                <li className="nav-item">
                  <button onClick={handleLogout} className="btn btn-primary btn-sm ms-2">
                    Déconnexion
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Connexion</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">Inscription</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </header>
  );
}

export default Header;
