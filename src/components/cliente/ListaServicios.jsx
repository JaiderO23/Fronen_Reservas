import React, { useState, useEffect } from 'react';
import { obtenerServicios } from '../../services/api';
import Loading from '../common/Loading';
import './ListaServicios.css';

const ListaServicios = ({ onSeleccionar }) => {
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [servicioSeleccionado, setServicioSeleccionado] = useState(null);

  useEffect(() => {
    cargarServicios();
  }, []);

  const cargarServicios = async () => {
    try {
      setLoading(true);
      const response = await obtenerServicios();
      setServicios(response.data);
    } catch (err) {
      setError('Error al cargar los servicios');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSeleccionar = (servicio) => {
    setServicioSeleccionado(servicio.id);
    onSeleccionar(servicio);
  };

  if (loading) return <Loading message="Cargando servicios..." />;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="servicios-container">
      <h2>Selecciona un Servicio</h2>
      <div className="servicios-grid">
        {servicios.map((servicio) => (
          <div
            key={servicio.id}
            className={`servicio-card ${servicioSeleccionado === servicio.id ? 'selected' : ''}`}
            onClick={() => handleSeleccionar(servicio)}
          >
            <h3>{servicio.nombre}</h3>
            <p className="servicio-descripcion">{servicio.descripcion}</p>
            <div className="servicio-info">
              <span className="servicio-duracion">
                ⏱️ {servicio.duracionMinutos} min
              </span>
              {servicio.precio && (
                <span className="servicio-precio">
                  💰 ${servicio.precio}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListaServicios;