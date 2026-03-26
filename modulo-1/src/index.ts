import { calcularMedia, calcularMediana, filtrarAtipicos } from "./math-utils.js";

// Datos de prueba
const datos = [4, 8, 15, 16, 23, 42, 100];

console.log("Datos:", datos);
console.log("Media:", calcularMedia(datos));
console.log("Mediana:", calcularMediana(datos));
console.log("Sin atípicos (límite 20):", filtrarAtipicos(datos, 20));

// Caso límite: array vacío
const vacio: number[] = [];
console.log("\nArray vacío:");
console.log("Media:", calcularMedia(vacio));
console.log("Mediana:", calcularMediana(vacio));
console.log("Sin atípicos (límite 20):", filtrarAtipicos(vacio, 20));
