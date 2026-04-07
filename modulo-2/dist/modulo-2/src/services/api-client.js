// Datos simulados
const estudiantes = [
    { id: "1", nombre: "Ana", apellido: "García", email: "ana@uni.es", semestre: 3 },
    { id: "2", nombre: "Luis", apellido: "Pérez", email: "luis@uni.es", semestre: 5 },
];
const asignaturas = [
    { id: "1", nombre: "Matemáticas", creditos: 6, activa: true },
    { id: "2", nombre: "Historia", creditos: 4, activa: true },
];
export class ApiClient {
    // Simula el retardo de una base de datos
    delay(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
    async obtenerRecurso(endpoint) {
        if (!endpoint) {
            return {
                codigoEstado: 400,
                exito: false,
                datos: null,
                errores: ["El endpoint no puede estar vacío."],
            };
        }
        await this.delay(500);
        const [base, id] = endpoint.split("/");
        if (base === "estudiantes") {
            const dato = estudiantes.find((e) => e.id === id);
            if (!dato)
                return {
                    codigoEstado: 404,
                    exito: false,
                    datos: null,
                    errores: [`Estudiante con id "${id}" no encontrado.`],
                };
            return { codigoEstado: 200, exito: true, datos: dato };
        }
        if (base === "asignaturas") {
            const dato = asignaturas.find((a) => a.id === id);
            if (!dato)
                return {
                    codigoEstado: 404,
                    exito: false,
                    datos: null,
                    errores: [`Asignatura con id "${id}" no encontrada.`],
                };
            return { codigoEstado: 200, exito: true, datos: dato };
        }
        return {
            codigoEstado: 404,
            exito: false,
            datos: null,
            errores: [`Endpoint "${endpoint}" no reconocido.`],
        };
    }
    async obtenerEstudiante(id) {
        await this.delay(500);
        return estudiantes.find((e) => e.id === id) ?? null;
    }
    async obtenerAsignatura(id) {
        await this.delay(500);
        return asignaturas.find((a) => a.id === id) ?? null;
    }
}
