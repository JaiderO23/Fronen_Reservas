import React, { useState, useEffect } from 'react';
import { 
  obtenerDiasBloqueados, 
  crearDiaBloqueado, 
  actualizarDiaBloqueado, 
  eliminarDiaBloqueado 
} from '../../services/api';
import Loading from '../common/Loading';
import './GestionDiasBloqueados.css';

const GestionDiasBloqueados = () => {
  const [dias, setDias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [diaActual, setDiaActual] = useState(null);
  const [formData, setFormData] = useState({
    fecha: '',
    motivo: ''
  });

  useEffect(() => {
    cargarDias();
  }, []);

  const cargarDias = async () => {
    try {
      setLoading(true);
      const response = await obtenerDiasBloqueados();
      setDias(response.data);
    } catch (err) {
      setError('Error al cargar los días bloqueados');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleNuevo = () => {
    setModoEdicion(false);
    setDiaActual(null);
    setFormData({
      fecha: '',
      motivo: ''
    });
    setMostrarModal(true);
  };

  const handleEditar = (dia) => {
    setModoEdicion(true);
    setDiaActual(dia);
    setFormData({
      fecha: dia.fecha,
      motivo: dia.motivo || ''
    });
    setMostrarModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (modoEdicion) {
        await actualizarDiaBloqueado(diaActual.id, formData);
      } else {
        await crearDiaBloqueado(formData);
      }
      await cargarDias();
      setMostrarModal(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Error al guardar el día bloqueado');
      console.error(err);
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este bloqueo?')) return;

    try {
      await eliminarDiaBloqueado(id);
      await cargarDias();
    } catch (err) {
      alert('Error al eliminar el día bloqueado');
      console.error(err);
    }
  };

  const formatearFecha = (fecha) => {
    const date = new Date(fecha + 'T00:00:00');
    return date.toLocaleDateString('es-ES', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const obtenerFechaMinima = () => {
    return new Date().toISOString().split('T')[0];
  };

  if (loading) return <Loading message="Cargando días bloqueados..." />;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="gestion-dias-container">
      <div className="gestion-header">
        <h2>🚫 Gestión de Días Bloqueados</h2>
        <button onClick={handleNuevo} className="btn btn-primary">
          + Bloquear Día
        </button>
      </div>

      {dias.length === 0 ? (
        <div className="no-data">No hay días bloqueados</div>
      ) : (
        <div className="dias-grid">
          {dias.map((dia) => (
            <div key={dia.id} className="dia-card">
              <div className="dia-fecha">
                📅 {formatearFecha(dia.fecha)}
              </div>
              <div className="dia-motivo">
                {dia.motivo || 'Sin motivo especificado'}
              </div>
              <div className="dia-acciones">
                <button onClick={() => handleEditar(dia)} className="btn-accion btn-editar">
                  ✏️
                </button>
                <button onClick={() => handleEliminar(dia.id)} className="btn-accion btn-eliminar">
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {mostrarModal && (
        <div className="modal-overlay" onClick={() => setMostrarModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{modoEdicion ? 'Editar Día Bloqueado' : 'Bloquear Día'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Fecha *</label>
                <input
                  type="date"
                  name="fecha"
                  value={formData.fecha}
                  onChange={handleChange}
                  required
                  min={obtenerFechaMinima()}
                />
              </div>

              <div className="form-group">
                <label>Motivo</label>
                <textarea
                  name="motivo"
                  value={formData.motivo}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Ej: Feriado, Vacaciones, etc."
                />
              </div>

              <div className="modal-acciones">
                <button type="button" onClick={() => setMostrarModal(false)} className="btn btn-secondary">
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  {modoEdicion ? 'Actualizar' : 'Bloquear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GestionDiasBloqueados;