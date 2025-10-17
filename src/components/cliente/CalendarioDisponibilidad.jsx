import React, { useState, useEffect } from 'react';
import { verificarDisponibilidad } from '../../services/api';
import Loading from '../common/Loading';
import './CalendarioDisponibilidad.css';

const CalendarioDisponibilidad = ({ servicio, onSeleccionarHorario }) => {
  const [fechaSeleccionada, setFechaSeleccionada] = useState('');
  const [disponibilidad, setDisponibilidad] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [horarioSeleccionado, setHorarioSeleccionado] = useState(null);

  // Establecer fecha mínima como hoy
  useEffect(() => {
    const hoy = new Date().toISOString().split('T')[0];
    setFechaSeleccionada(hoy);
  }, []);

  // Cargar disponibilidad cuando cambia la fecha
  useEffect(() => {
    if (fechaSeleccionada && servicio) {
      cargarDisponibilidad();
    }
  }, [fechaSeleccionada, servicio]);

  const cargarDisponibilidad = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await verificarDisponibilidad(fechaSeleccionada, servicio.id);
      setDisponibilidad(response.data);
    } catch (err) {
      setError('Error al verificar disponibilidad');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSeleccionarHorario = (horario) => {
    if (!horario.disponible) return;
    
    setHorarioSeleccionado(horario);
    onSeleccionarHorario({
      fecha: fechaSeleccionada,
      horaInicio: horario.horaInicio,
      horaFin: horario.horaFin
    });
  };

  const formatearHora = (hora) => {
    return hora.substring(0, 5); // HH:mm
  };

  const obtenerFechaMinima = () => {
    return new Date().toISOString().split('T')[0];
  };

  const obtenerFechaMaxima = () => {
    const fecha = new Date();
    fecha.setMonth(fecha.getMonth() + 3); // 3 meses adelante
    return fecha.toISOString().split('T')[0];
  };

  if (!servicio) {
    return (
      <div className="calendario-container">
        <p className="info-message">Primero selecciona un servicio</p>
      </div>
    );
  }

  return (
    <div className="calendario-container">
      <h2>Selecciona Fecha y Hora</h2>
      
      <div className="fecha-selector">
        <label htmlFor="fecha">Fecha:</label>
        <input
          type="date"
          id="fecha"
          value={fechaSeleccionada}
          onChange={(e) => setFechaSeleccionada(e.target.value)}
          min={obtenerFechaMinima()}
          max={obtenerFechaMaxima()}
        />
      </div>

      {loading && <Loading message="Verificando disponibilidad..." />}
      
      {error && <div className="error">{error}</div>}

      {disponibilidad && !loading && (
        <div className="disponibilidad-info">
          {!disponibilidad.disponible ? (
            <div className="no-disponible">
              <p>⚠️ {disponibilidad.motivo}</p>
            </div>
          ) : (
            <div className="horarios-grid">
              <h3>Horarios Disponibles</h3>
              <div className="horarios-lista">
                {disponibilidad.horariosDisponibles.map((horario, index) => (
                  <button
                    key={index}
                    className={`horario-btn ${
                      !horario.disponible ? 'no-disponible' : ''
                    } ${
                      horarioSeleccionado?.horaInicio === horario.horaInicio ? 'selected' : ''
                    }`}
                    onClick={() => handleSeleccionarHorario(horario)}
                    disabled={!horario.disponible}
                  >
                    {formatearHora(horario.horaInicio)} - {formatearHora(horario.horaFin)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CalendarioDisponibilidad;