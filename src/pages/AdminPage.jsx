import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Dashboard from '../components/admin/Dashboard';
import ListaReservas from '../components/admin/ListaReservas';
import GestionServicios from '../components/admin/GestionServicios';
import GestionHorarios from '../components/admin/GestionHorarios';
import GestionDiasBloqueados from '../components/admin/GestionDiasBloqueados';
import Login from '../components/admin/Login';
import './AdminPage.css';

const AdminPage = () => {
  const { isAuthenticated } = useAuth();
  const [seccionActiva, setSeccionActiva] = useState('dashboard');

  if (!isAuthenticated()) {
    return <Login />;
  }

  const renderSeccion = () => {
    switch (seccionActiva) {
      case 'dashboard':
        return <Dashboard />;
      case 'reservas':
        return <ListaReservas />;
      case 'servicios':
        return <GestionServicios />;
      case 'horarios':
        return <GestionHorarios />;
      case 'dias-bloqueados':
        return <GestionDiasBloqueados />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-sidebar">
        <div className="sidebar-header">
          <h3>Panel Admin</h3>
        </div>
        <nav className="sidebar-nav">
          <button
            className={`sidebar-item ${seccionActiva === 'dashboard' ? 'active' : ''}`}
            onClick={() => setSeccionActiva('dashboard')}
          >
            📊 Dashboard
          </button>
          <button
            className={`sidebar-item ${seccionActiva === 'reservas' ? 'active' : ''}`}
            onClick={() => setSeccionActiva('reservas')}
          >
            📋 Reservas
          </button>
          <button
            className={`sidebar-item ${seccionActiva === 'servicios' ? 'active' : ''}`}
            onClick={() => setSeccionActiva('servicios')}
          >
            🛠️ Servicios
          </button>
          <button
            className={`sidebar-item ${seccionActiva === 'horarios' ? 'active' : ''}`}
            onClick={() => setSeccionActiva('horarios')}
          >
            ⏰ Horarios
          </button>
          <button
            className={`sidebar-item ${seccionActiva === 'dias-bloqueados' ? 'active' : ''}`}
            onClick={() => setSeccionActiva('dias-bloqueados')}
          >
            🚫 Días Bloqueados
          </button>
        </nav>
      </div>
      <div className="admin-content">
        {renderSeccion()}
      </div>
    </div>
  );
};

export default AdminPage;