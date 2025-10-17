import React, { useState } from 'react';
import ListaServicios from '../components/cliente/ListaServicios';
import CalendarioDisponibilidad from '../components/cliente/CalendarioDisponibilidad';
import FormularioReserva from '../components/cliente/FormularioReserva';
import ConfirmacionReserva from '../components/cliente/ConfirmacionReserva';
import './ReservarPage.css';

const ReservarPage = () => {
  const [paso, setPaso] = useState(1);
  const [servicioSeleccionado, setServicioSeleccionado] = useState(null);
  const [horarioSeleccionado, setHorarioSeleccionado] = useState(null);
  const [reservaCreada, setReservaCreada] = useState(null);

  const handleSeleccionarServicio = (servicio) => {
    setServicioSeleccionado(servicio);
    setPaso(2);
  };

  const handleSeleccionarHorario = (horario) => {
    setHorarioSeleccionado(horario);
    setPaso(3);
  };

  const handleReservaCreada = (reserva) => {
    setReservaCreada(reserva);
    setPaso(4);
  };

  const renderPasos = () => {
    return (
      <div className="pasos-indicador">
        <div className={`paso ${paso >= 1 ? 'activo' : ''} ${paso > 1 ? 'completado' : ''}`}>
          <div className="paso-numero">1</div>
          <div className="paso-texto">Servicio</div>
        </div>
        <div className="paso-linea"></div>
        <div className={`paso ${paso >= 2 ? 'activo' : ''} ${paso > 2 ? 'completado' : ''}`}>
          <div className="paso-numero">2</div>
          <div className="paso-texto">Fecha y Hora</div>
        </div>
        <div className="paso-linea"></div>
        <div className={`paso ${paso >= 3 ? 'activo' : ''} ${paso > 3 ? 'completado' : ''}`}>
          <div className="paso-numero">3</div>
          <div className="paso-texto">Datos</div>
        </div>
        <div className="paso-linea"></div>
        <div className={`paso ${paso >= 4 ? 'activo' : ''}`}>
          <div className="paso-numero">4</div>
          <div className="paso-texto">Confirmación</div>
        </div>
      </div>
    );
  };

  return (
    <div className="reservar-page">
      <div className="container">
        <h1>Hacer una Reserva</h1>
        
        {paso < 4 && renderPasos()}

        <div className="contenido-reserva">
          {paso === 1 && (
            <ListaServicios onSeleccionar={handleSeleccionarServicio} />
          )}

          {paso === 2 && (
            <>
              <CalendarioDisponibilidad 
                servicio={servicioSeleccionado}
                onSeleccionarHorario={handleSeleccionarHorario}
              />
              <button 
                onClick={() => setPaso(1)} 
                className="btn btn-secondary"
              >
                ← Cambiar Servicio
              </button>
            </>
          )}

          {paso === 3 && (
            <>
              <FormularioReserva
                servicio={servicioSeleccionado}
                horario={horarioSeleccionado}
                onReservaCreada={handleReservaCreada}
              />
              <button 
                onClick={() => setPaso(2)} 
                className="btn btn-secondary"
              >
                ← Cambiar Horario
              </button>
            </>
          )}

          {paso === 4 && (
            <ConfirmacionReserva reserva={reservaCreada} />
          )}
        </div>
      </div>
    </div>
  );
};

export default ReservarPage;