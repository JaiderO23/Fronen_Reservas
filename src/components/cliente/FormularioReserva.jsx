import React, { useState } from 'react';
import { crearReserva } from '../../services/api';
import './FormularioReserva.css';

const FormularioReserva = ({ servicio, horario, onReservaCreada }) => {
  const [formData, setFormData] = useState({
    nombreCliente: '',
    emailCliente: '',
    telefonoCliente: '',
    notas: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!servicio || !horario) {
      setError('Por favor selecciona un servicio y horario');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const params = {
        servicioId: servicio.id,
        fecha: horario.fecha,
        horaInicio: horario.horaInicio,
        nombreCliente: formData.nombreCliente,
        emailCliente: formData.emailCliente,
        telefonoCliente: formData.telefonoCliente,
        notas: formData.notas || ''
      };

      const response = await crearReserva(params);
      onReservaCreada(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al crear la reserva');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!servicio || !horario) {
    return (
      <div className="formulario-container">
        <p className="info-message">Primero selecciona un servicio y horario</p>
      </div>
    );
  }

  const formatearFecha = (fecha) => {
    const date = new Date(fecha + 'T00:00:00');
    return date.toLocaleDateString('es-ES', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="formulario-container">
      <h2>Completa tus Datos</h2>

      <div className="resumen-reserva">
        <h3>Resumen de tu Reserva</h3>
        <p><strong>Servicio:</strong> {servicio.nombre}</p>
        <p><strong>Fecha:</strong> {formatearFecha(horario.fecha)}</p>
        <p><strong>Hora:</strong> {horario.horaInicio.substring(0, 5)} - {horario.horaFin.substring(0, 5)}</p>
        {servicio.precio && <p><strong>Precio:</strong> ${servicio.precio}</p>}
      </div>

      <form onSubmit={handleSubmit} className="formulario-reserva">
        <div className="form-group">
          <label htmlFor="nombreCliente">Nombre Completo *</label>
          <input
            type="text"
            id="nombreCliente"
            name="nombreCliente"
            value={formData.nombreCliente}
            onChange={handleChange}
            required
            placeholder="Juan Pérez"
          />
        </div>

        <div className="form-group">
          <label htmlFor="emailCliente">Email *</label>
          <input
            type="email"
            id="emailCliente"
            name="emailCliente"
            value={formData.emailCliente}
            onChange={handleChange}
            required
            placeholder="juan@ejemplo.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="telefonoCliente">Teléfono *</label>
          <input
            type="tel"
            id="telefonoCliente"
            name="telefonoCliente"
            value={formData.telefonoCliente}
            onChange={handleChange}
            required
            placeholder="+57 300 123 4567"
          />
        </div>

        <div className="form-group">
          <label htmlFor="notas">Notas adicionales (opcional)</label>
          <textarea
            id="notas"
            name="notas"
            value={formData.notas}
            onChange={handleChange}
            rows="4"
            placeholder="Alguna indicación especial..."
          />
        </div>

        {error && <div className="error">{error}</div>}

        <button type="submit" className="btn btn-primary btn-large" disabled={loading}>
          {loading ? 'Procesando...' : 'Confirmar Reserva'}
        </button>
      </form>
    </div>
  );
};

export default FormularioReserva;