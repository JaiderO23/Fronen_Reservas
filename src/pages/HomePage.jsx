import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <section className="hero">
        <h1>Sistema de Reservas</h1>
        <p className="hero-subtitle">
          Reserva tu cita de manera fácil y rápida
        </p>
        <button onClick={() => navigate('/reservar')} className="btn btn-primary btn-hero">
          Reservar Ahora
        </button>
      </section>

      <section className="features">
        <div className="container">
          <h2>¿Cómo funciona?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">1️⃣</div>
              <h3>Selecciona un Servicio</h3>
              <p>Elige el servicio que necesitas de nuestro catálogo</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">2️⃣</div>
              <h3>Escoge Fecha y Hora</h3>
              <p>Selecciona el día y horario que más te convenga</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">3️⃣</div>
              <h3>Completa tus Datos</h3>
              <p>Proporciona tu información de contacto</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">✅</div>
              <h3>¡Listo!</h3>
              <p>Recibirás un correo con la confirmación</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>¿Listo para reservar?</h2>
        <button onClick={() => navigate('/reservar')} className="btn btn-secondary btn-large">
          Comenzar Ahora
        </button>
      </section>
    </div>
  );
};

export default HomePage;