import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// SERVICIOS
export const obtenerServicios = () => api.get('/servicios/activos');

export const obtenerServicioPorId = (id) => api.get(`/servicios/${id}`);

export const crearServicio = (servicio) => api.post('/servicios', servicio);

export const actualizarServicio = (id, servicio) => api.put(`/servicios/${id}`, servicio);

export const eliminarServicio = (id) => api.delete(`/servicios/${id}`);

// RESERVAS
export const crearReserva = (params) => {
  return api.post('/reservas', null, { params });
};

export const obtenerReservaPorCodigo = (codigo) => api.get(`/reservas/codigo/${codigo}`);

export const obtenerTodasReservas = () => api.get('/reservas');

export const obtenerReservasPorEstado = (estado) => api.get(`/reservas/estado/${estado}`);

export const actualizarEstadoReserva = (id, estado) => {
  return api.put(`/reservas/${id}/estado`, null, { params: { estado } });
};

export const eliminarReserva = (id) => api.delete(`/reservas/${id}`);

// DISPONIBILIDAD
export const verificarDisponibilidad = (fecha, servicioId) => {
  return api.get('/reservas/disponibilidad', {
    params: { fecha, servicioId }
  });
};

//HORARIOS
export const obtenerHorarios = () => api.get('/horarios');

export const obtenerHorariosActivos = () => api.get('/horarios/activos');

export const crearHorario = (horario) => api.post('/horarios', horario);

export const actualizarHorario = (id, horario) => api.put(`/horarios/${id}`, horario);

export const eliminarHorario = (id) => api.delete(`/horarios/${id}`);

//  DÍAS BLOQUEADOS 
export const obtenerDiasBloqueados = () => api.get('/dias-bloqueados');

export const obtenerDiasBloqueadosFuturos = () => api.get('/dias-bloqueados/futuros');

export const crearDiaBloqueado = (dia) => api.post('/dias-bloqueados', dia);

export const actualizarDiaBloqueado = (id, dia) => api.put(`/dias-bloqueados/${id}`, dia);

export const eliminarDiaBloqueado = (id) => api.delete(`/dias-bloqueados/${id}`);

//  AUTENTICACIÓN 
export const login = (username, password) => {
  return api.post('/usuarios/login', null, {
    params: { username, password }
  });
};

export default api;