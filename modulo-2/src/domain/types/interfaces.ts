// Respuesta genérica de la API
export interface RespuestaAPI<T> {
  codigoEstado: number;
  exito: boolean;
  datos: T;
  errores?: string[];
}

// ENTIDAD 1: Estudiante
export interface IEstudiante {
  readonly id: string;
  nombre: string;
  apellido: string;
  email: string;
  semestre: number;
}

// ENTIDAD 2: Asignatura
export interface IAsignatura {
  readonly id: string;
  nombre: string;
  creditos: number;
  activa: boolean;
}
