import React, { useState, useEffect } from 'react';
import { 
  obtenerHorarios, 
  crearHorario, 
  actualizarHorario, 
  eliminarHorario 
} from '../../services/api';
import Loading from '../common/Loading';
import './GestionHorarios.css';

const GestionHorarios = () => {
  const [horarios, setHorarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [horarioActual, setHorarioActual] = useState(null);
  const [formData, setFormData] = useState({
    diaSemana: 'LUNES',
    horaInicio: '09:00',
    horaFin: '17:00',
    activo: true
  });

  const diasSemana = ['LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES', 'SABADO', 'DOMINGO'];

  useEffect(() => {
    cargarHorarios();
  }, []);

  const cargarHorarios = async () => {
    try {
      setLoading(true);
      const response = await obtenerHorarios();
      setHorarios(response.data);
    } catch (err) {
      setError('Error al cargar los horarios');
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
    setHorarioActual(null);
    setFormData({
      diaSemana: 'LUNES',
      horaInicio: '09:00',
      horaFin: '17:00',
      activo: true
    });
    setMostrarModal(true);
  };

  const handleEditar = (horario) => {
    setModoEdicion(true);
    setHorarioActual(horario);
    setFormData({
      diaSemana: horario.diaSemana,
      horaInicio: horario.horaInicio.substring(0, 5),
      horaFin: horario.horaFin.substring(0, 5),
      activo: horario.activo
    });
    setMostrarModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (modoEdicion) {
        await actualizarHorario(horarioActual.id, formData);
      } else {
        await crearHorario(formData);
      }
      await cargarHorarios();
      setMostrarModal(false);
    } catch (err) {
      alert('Error al guardar el horario');
      console.error(err);
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este horario?')) return;

    try {
      await eliminarHorario(id);
      await cargarHorarios();
    } catch (err) {
      alert('Error al eliminar el horario');
      console.error(err);
    }
  };

  if (loading) return <Loading message="Cargando horarios..." />;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="gestion-horarios-container">
      <div className="gestion-header">
        <h2>⏰ Gestión de Horarios</h2>
        <button onClick={handleNuevo} className="btn btn-primary">
          + Nuevo Horario
        </button>
      </div>

      <div className="horarios-grid">
        {diasSemana.map((dia) => {
          const horario = horarios.find(h => h.diaSemana === dia);
          return (
            <div key={dia} className={`horario-card ${horario?.activo ? 'activo' : 'inactivo'}`}>
              <h3>{dia}</h3>
              {horario ? (
                <>
                  <div className="horario-info">
                    <p>{horario.horaInicio.substring(0, 5)} - {horario.horaFin.substring(0, 5)}</p>
                    <span className={`badge ${horario.activo ? 'badge-activo' : 'badge-inactivo'}`}>
                      {horario.activo ? 'Abierto' : 'Cerrado'}
                    </span>
                  </div>
                  <div className="horario-acciones">
                    <button onClick={() => handleEditar(horario)} className="btn-accion btn-editar">
                      ✏️ Editar
                    </button>
                    <button onClick={() => handleEliminar(horario.id)} className="btn-accion btn-eliminar">
                      🗑️
                    </button>
                  </div>
                </>
              ) : (
                <p className="sin-horario">Sin horario configurado</p>
              )}
            </div>
          );
        })}
      </div>

      {mostrarModal && (
        <div className="modal-overlay" onClick={() => setMostrarModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{modoEdicion ? 'Editar Horario' : 'Nuevo Horario'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Día de la Semana *</label>
                <select
                  name="diaSemana"
                  value={formData.diaSemana}
                  onChange={handleChange}
                  required
                  disabled={modoEdicion}
                >
                  {diasSemana.map(dia => (
                    <option key={dia} value={dia}>{dia}</option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Hora Inicio *</label>
                  <input
                    type="time"
                    name="horaInicio"
                    value={formData.horaInicio}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Hora Fin *</label>
                  <input
                    type="time"
                    name="horaFin"
                    value={formData.horaFin}
                    onChange={handleChange}
                    required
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
                  Activo (Abierto)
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

export default GestionHorarios;