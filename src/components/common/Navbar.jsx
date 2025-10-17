import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, logoutUser, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          📅 Sistema de Reservas
        </Link>
        
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/" className="navbar-link">Inicio</Link>
          </li>
          <li className="navbar-item">
            <Link to="/reservar" className="navbar-link">Reservar</Link>
          </li>
          
          {isAuthenticated() ? (
            <>
              <li className="navbar-item">
                <Link to="/admin" className="navbar-link">Panel Admin</Link>
              </li>
              <li className="navbar-item">
                <span className="navbar-user">👤 {user?.username}</span>
              </li>
              <li className="navbar-item">
                <button onClick={handleLogout} className="btn-logout">
                  Cerrar Sesión
                </button>
              </li>
            </>
          ) : (
            <li className="navbar-item">
              <Link to="/admin" className="navbar-link btn-admin">
                🔐 Iniciar Sesión
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;