import React, { useState, useEffect } from 'react';
import { obtenerTodasReservas, actualizarEstadoReserva, eliminarReserva } from '../../services/api';
import Loading from '../common/Loading';
import './ListaReservas.css';

const ListaReservas = () => {
  const [reservas, setReservas] = useState([]);
  const [filtro, setFiltro] = useState('TODAS');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    cargarReservas();
  }, []);

  const cargarReservas = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await obtenerTodasReservas();
      setReservas(response.data);
    } catch (err) {
      setError('Error al cargar las reservas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCambiarEstado = async (id, nuevoEstado) => {
    if (!window.confirm(`¿Cambiar estado a ${nuevoEstado}?`)) return;

    try {
      await actualizarEstadoReserva(id, nuevoEstado);
      await cargarReservas();
    } catch (err) {
      alert('Error al actualizar el estado');
      console.error(err);
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar esta reserva?')) return;

    try {
      await eliminarReserva(id);
      await cargarReservas();
    } catch (err) {
      alert('Error al eliminar la reserva');
      console.error(err);
    }
  };

  const reservasFiltradas = filtro === 'TODAS' 
    ? reservas 
    : reservas.filter(r => r.estado === filtro);

  const formatearFecha = (fecha) => {
    const date = new Date(fecha + 'T00:00:00');
    return date.toLocaleDateString('es-ES');
  };

  if (loading) return <Loading message="Cargando reservas..." />;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="lista-reservas-container">
      <div className="lista-header">
        <h2>📋 Gestión de Reservas</h2>
        <button onClick={cargarReservas} className="btn btn-secondary">
          🔄 Actualizar
        </button>
      </div>

      <div className="filtros-container">
        <button 
          className={`filtro-btn ${filtro === 'TODAS' ? 'active' : ''}`}
          onClick={() => setFiltro('TODAS')}
        >
          Todas ({reservas.length})
        </button>
        <button 
          className={`filtro-btn ${filtro === 'PENDIENTE' ? 'active' : ''}`}
          onClick={() => setFiltro('PENDIENTE')}
        >
          Pendientes ({reservas.filter(r => r.estado === 'PENDIENTE').length})
        </button>
        <button 
          className={`filtro-btn ${filtro === 'CONFIRMADA' ? 'active' : ''}`}
          onClick={() => setFiltro('CONFIRMADA')}
        >
          Confirmadas ({reservas.filter(r => r.estado === 'CONFIRMADA').length})
        </button>
        <button 
          className={`filtro-btn ${filtro === 'COMPLETADA' ? 'active' : ''}`}
          onClick={() => setFiltro('COMPLETADA')}
        >
          Completadas ({reservas.filter(r => r.estado === 'COMPLETADA').length})
        </button>
        <button 
          className={`filtro-btn ${filtro === 'CANCELADA' ? 'active' : ''}`}
          onClick={() => setFiltro('CANCELADA')}
        >
          Canceladas ({reservas.filter(r => r.estado === 'CANCELADA').length})
        </button>
      </div>

      {reservasFiltradas.length === 0 ? (
        <div className="no-data">No hay reservas para mostrar</div>
      ) : (
        <div className="tabla-container">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Cliente</th>
                <th>Servicio</th>
                <th>Fecha</th>
                <th>Hora</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {reservasFiltradas.map((reserva) => (
                <tr key={reserva.id}>
                  <td className="codigo-cell">{reserva.codigoConfirmacion}</td>
                  <td>
                    <div className="cliente-info">
                      <strong>{reserva.cliente.nombre}</strong>
                      <small>{reserva.cliente.email}</small>
                      <small>{reserva.cliente.telefono}</small>
                    </div>
                  </td>
                  <td>{reserva.servicio.nombre}</td>
                  <td>{formatearFecha(reserva.fechaReserva)}</td>
                  <td>
                    {reserva.horaInicio.substring(0, 5)} - {reserva.horaFin.substring(0, 5)}
                  </td>
                  <td>
                    <span className={`badge badge-${reserva.estado.toLowerCase()}`}>
                      {reserva.estado}
                    </span>
                  </td>
                  <td className="acciones-cell">
                    {reserva.estado === 'PENDIENTE' && (
                      <>
                        <button 
                          onClick={() => handleCambiarEstado(reserva.id, 'CONFIRMADA')}
                          className="btn-accion btn-confirmar"
                          title="Confirmar"
                        >
                          ✓
                        </button>
                        <button 
                          onClick={() => handleCambiarEstado(reserva.id, 'CANCELADA')}
                          className="btn-accion btn-cancelar"
                          title="Cancelar"
                        >
                          ✗
                        </button>
                      </>
                    )}
                    {reserva.estado === 'CONFIRMADA' && (
                      <>
                        <button 
                          onClick={() => handleCambiarEstado(reserva.id, 'COMPLETADA')}
                          className="btn-accion btn-completar"
                          title="Completar"
                        >
                          ✓✓
                        </button>
                        <button 
                          onClick={() => handleCambiarEstado(reserva.id, 'CANCELADA')}
                          className="btn-accion btn-cancelar"
                          title="Cancelar"
                        >
                          ✗
                        </button>
                      </>
                    )}
                    <button 
                      onClick={() => handleEliminar(reserva.id)}
                      className="btn-accion btn-eliminar"
                      title="Eliminar"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ListaReservas;