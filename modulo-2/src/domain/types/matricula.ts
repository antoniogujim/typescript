import type { IAsignatura, IEstudiante } from "./interfaces.js";

// Unión Discriminada: EstadoMatricula

interface MatriculaActiva {
  tipo: "ACTIVA";
  estudiante: IEstudiante;
  asignaturas: IAsignatura[];
}

interface MatriculaSuspendida {
  tipo: "SUSPENDIDA";
  estudiante: IEstudiante;
  motivoSuspension: string;
}

interface MatriculaFinalizada {
  tipo: "FINALIZADA";
  estudiante: IEstudiante;
  notaMedia: number;
}

export type EstadoMatricula =
  | MatriculaActiva
  | MatriculaSuspendida
  | MatriculaFinalizada;

// Reportes basados en el estado de la matrícula

export function generarReporte(estado: EstadoMatricula): string {
  switch (estado.tipo) {
    case "ACTIVA":
      return `${estado.estudiante.nombre} tiene matrícula activa con ${estado.asignaturas.length} asignatura(s).`;
    case "SUSPENDIDA":
      return `${estado.estudiante.nombre} tiene la matrícula suspendida. Motivo: ${estado.motivoSuspension}.`;
    case "FINALIZADA":
      return `${estado.estudiante.nombre} ha finalizado con una nota media de ${estado.notaMedia}.`;
    default: {
      const comprobacionExhaustiva: never = estado;
      throw new Error(`Estado no manejado: ${comprobacionExhaustiva}`);
    }
  }
}
