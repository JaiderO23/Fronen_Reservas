import React, { useState, useEffect } from 'react';
import { 
  obtenerServicios, 
  crearServicio, 
  actualizarServicio, 
  eliminarServicio 
} from '../../services/api';
import Loading from '../common/Loading';
import './GestionServicios.css';

const GestionServicios = () => {
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [servicioActual, setServicioActual] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    duracionMinutos: '',
    precio: '',
    activo: true
  });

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

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value
    });
  };

  const handleNuevo = () => {
    setModoEdicion(false);
    setServicioActual(null);
    setFormData({
      nombre: '',
      descripcion: '',
      duracionMinutos: '',
      precio: '',
      activo: true
    });
    setMostrarModal(true);
  };

  const handleEditar = (servicio) => {
    setModoEdicion(true);
    setServicioActual(servicio);
    setFormData({
      nombre: servicio.nombre,
      descripcion: servicio.descripcion || '',
      duracionMinutos: servicio.duracionMinutos,
      precio: servicio.precio || '',
      activo: servicio.activo
    });
    setMostrarModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (modoEdicion) {
        await actualizarServicio(servicioActual.id, formData);
      } else {
        await crearServicio(formData);
      }
      await cargarServicios();
      setMostrarModal(false);
    } catch (err) {
      alert('Error al guardar el servicio');
      console.error(err);
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este servicio?')) return;

    try {
      await eliminarServicio(id);
      await cargarServicios();
    } catch (err) {
      alert('Error al eliminar el servicio');
      console.error(err);
    }
  };

  if (loading) return <Loading message="Cargando servicios..." />;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="gestion-servicios-container">
      <div className="gestion-header">
        <h2>🛠️ Gestión de Servicios</h2>
        <button onClick={handleNuevo} className="btn btn-primary">
          + Nuevo Servicio
        </button>
      </div>

      <div className="servicios-tabla">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Duración</th>
              <th>Precio</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {servicios.map((servicio) => (
              <tr key={servicio.id}>
                <td><strong>{servicio.nombre}</strong></td>
                <td>{servicio.descripcion}</td>
                <td>{servicio.duracionMinutos} min</td>
                <td>${servicio.precio}</td>
                <td>
                  <span className={`badge ${servicio.activo ? 'badge-activo' : 'badge-inactivo'}`}>
                    {servicio.activo ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td className="acciones-cell">
                  <button 
                    onClick={() => handleEditar(servicio)}
                    className="btn-accion btn-editar"
                  >
                    ✏️
                  </button>
                  <button 
                    onClick={() => handleEliminar(servicio.id)}
                    className="btn-accion btn-eliminar"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {mostrarModal && (
        <div className="modal-overlay" onClick={() => setMostrarModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{modoEdicion ? 'Editar Servicio' : 'Nuevo Servicio'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nombre *</label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Descripción</label>
                <textarea
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleChange}
                  rows="3"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Duración (minutos) *</label>
                  <input
                    type="number"
                    name="duracionMinutos"
                    value={formData.duracionMinutos}
                    onChange={handleChange}
                    required
                    min="1"
                  />
                </div>

                <div className="form-group">
                  <label>Precio</label>
                  <input
                    type="number"
                    name="precio"
                    value={formData.precio}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="activo"
                    checked={formData.activo}
                    onChange={handleChange}
                  />
                  Activo
                </label>
              </div>

              <div className="modal-acciones">
                <button type="button" onClick={() => setMostrarModal(false)} className="btn btn-secondary">
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  {modoEdicion ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GestionServicios;