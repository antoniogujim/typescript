// Reportes basados en el estado de la matrícula
export function generarReporte(estado) {
    switch (estado.tipo) {
        case "ACTIVA":
            return `${estado.estudiante.nombre} tiene matrícula activa con ${estado.asignaturas.length} asignatura(s).`;
        case "SUSPENDIDA":
            return `${estado.estudiante.nombre} tiene la matrícula suspendida. Motivo: ${estado.motivoSuspension}.`;
        case "FINALIZADA":
            return `${estado.estudiante.nombre} ha finalizado con una nota media de ${estado.notaMedia}.`;
    }
}
