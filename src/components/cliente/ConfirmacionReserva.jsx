import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ConfirmacionReserva.css';

const ConfirmacionReserva = ({ reserva }) => {
  const navigate = useNavigate();

  const formatearFecha = (fecha) => {
    const date = new Date(fecha + 'T00:00:00');
    return date.toLocaleDateString('es-ES', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleNuevaReserva = () => {
    navigate('/reservar');
    window.location.reload();
  };

  return (
    <div className="confirmacion-container">
      <div className="confirmacion-card">
        <div className="confirmacion-icono">✅</div>
        <h1>¡Reserva Creada Exitosamente!</h1>
        <p className="confirmacion-mensaje">
          Hemos enviado un correo de confirmación a <strong>{reserva.cliente.email}</strong>
        </p>

        <div className="confirmacion-detalles">
          <h3>Detalles de tu Reserva</h3>
          <div className="detalle-item">
            <span className="detalle-label">Código de Confirmación:</span>
            <span className="detalle-valor codigo">{reserva.codigoConfirmacion}</span>
          </div>
          <div className="detalle-item">
            <span className="detalle-label">Servicio:</span>
            <span className="detalle-valor">{reserva.servicio.nombre}</span>
          </div>
          <div className="detalle-item">
            <span className="detalle-label">Fecha:</span>
            <span className="detalle-valor">{formatearFecha(reserva.fechaReserva)}</span>
          </div>
          <div className="detalle-item">
            <span className="detalle-label">Hora:</span>
            <span className="detalle-valor">
              {reserva.horaInicio.substring(0, 5)} - {reserva.horaFin.substring(0, 5)}
            </span>
          </div>
          <div className="detalle-item">
            <span className="detalle-label">Estado:</span>
            <span className="badge badge-pendiente">{reserva.estado}</span>
          </div>
        </div>

        <div className="confirmacion-info">
          <p>📧 Revisa tu correo electrónico para más detalles</p>
          <p>⏰ Tu reserva está pendiente de aprobación</p>
          <p>✉️ Te notificaremos cuando sea confirmada</p>
        </div>

        <div className="confirmacion-acciones">
          <button onClick={() => navigate('/')} className="btn btn-secondary">
            Volver al Inicio
          </button>
          <button onClick={handleNuevaReserva} className="btn btn-primary">
            Hacer Otra Reserva
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmacionReserva;