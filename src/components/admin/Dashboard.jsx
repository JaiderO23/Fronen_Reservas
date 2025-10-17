import React, { useState, useEffect } from 'react';
import { obtenerTodasReservas, obtenerServicios } from '../../services/api';
import Loading from '../common/Loading';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalReservas: 0,
    pendientes: 0,
    confirmadas: 0,
    completadas: 0,
    serviciosActivos: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarEstadisticas();
  }, []);

  const cargarEstadisticas = async () => {
    try {
      setLoading(true);
      const [reservasRes, serviciosRes] = await Promise.all([
        obtenerTodasReservas(),
        obtenerServicios()
      ]);

      const reservas = reservasRes.data;
      
      setStats({
        totalReservas: reservas.length,
        pendientes: reservas.filter(r => r.estado === 'PENDIENTE').length,
        confirmadas: reservas.filter(r => r.estado === 'CONFIRMADA').length,
        completadas: reservas.filter(r => r.estado === 'COMPLETADA').length,
        serviciosActivos: serviciosRes.data.filter(s => s.activo).length
      });
    } catch (err) {
      console.error('Error al cargar estadísticas:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading message="Cargando dashboard..." />;

  return (
    <div className="dashboard-container">
      <h2>📊 Dashboard</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-info">
            <h3>{stats.totalReservas}</h3>
            <p>Total Reservas</p>
          </div>
        </div>

        <div className="stat-card pending">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <h3>{stats.pendientes}</h3>
            <p>Pendientes</p>
          </div>
        </div>

        <div className="stat-card confirmed">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>{stats.confirmadas}</h3>
            <p>Confirmadas</p>
          </div>
        </div>

        <div className="stat-card completed">
          <div className="stat-icon">🎉</div>
          <div className="stat-info">
            <h3>{stats.completadas}</h3>
            <p>Completadas</p>
          </div>
        </div>

        <div className="stat-card services">
          <div className="stat-icon">🛠️</div>
          <div className="stat-info">
            <h3>{stats.serviciosActivos}</h3>
            <p>Servicios Activos</p>
          </div>
        </div>
      </div>

      <div className="dashboard-info">
        <h3>Acciones Rápidas</h3>
        <p>Usa el menú de navegación para gestionar reservas, servicios, horarios y días bloqueados.</p>
      </div>
    </div>
  );
};

export default Dashboard;