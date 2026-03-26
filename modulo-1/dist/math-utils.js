/**
 * Calcula la media aritmética de un array de números
 * @param array - Array de números
 * @returns La media aritmética
 */
export function calcularMedia(array) {
    // Caso límite: si el array está vacío no se puede calcular la media
    // Otra opción sería lanzar un error: throw new Error("El array no puede estar vacío")
    if (array.length === 0)
        return null;
    // reduce recorre el array acumulando la suma: empieza en 0 y añade cada número
    const total = array.reduce((suma, numero) => suma + numero, 0);
    // Dividimos la suma total entre la cantidad de elementos
    return total / array.length;
}
/**
 * Calcula la mediana de un array de números
 * @param array - Array de números
 * @returns El valor central al ordenar el array de menor a mayor
 */
export function calcularMediana(array) {
    // Caso límite: si el array está vacío no se puede calcular la mediana
    // Otra opción sería lanzar un error: throw new Error("El array no puede estar vacío")
    if (array.length === 0)
        return null;
    // Usamos spread [...array] para copiar el array sin modificar el original
    // sort con (a, b) => a - b ordena de menor a mayor
    const ordenado = [...array].sort((a, b) => a - b);
    // Math.floor redondea hacia abajo para obtener un índice entero
    const mitad = Math.floor(ordenado.length / 2);
    if (ordenado.length % 2 === 0) {
        // Si el número de elementos es par, no hay centro exacto:
        // hacemos la media de los dos elementos centrales
        return (ordenado[mitad - 1] + ordenado[mitad]) / 2;
    }
    else {
        // Si es impar, el elemento central es directamente la mediana
        return ordenado[mitad];
    }
}
/**
 * Filtra los valores atípicos de un array de números
 * @param array - Array de números
 * @param limite - Distancia máxima permitida respecto a la media
 * @returns Array sin los valores que superen el límite de distancia a la media
 */
export function filtrarAtipicos(array, limite) {
    // Caso límite: si el array está vacío no hay nada que filtrar, devolvemos array vacío
    // Aquí no tiene sentido devolver null porque un array vacío ya representa "ningún resultado"
    if (array.length === 0)
        return [];
    // Reutilizamos calcularMedia para obtener el punto de referencia
    const media = calcularMedia(array); //Como comprobamos que tiene longitúd, sabemos que será un número siempre y lo indicamos para que no de error
    // filter recorre el array y se queda solo con los elementos que cumplen la condición
    // Math.abs devuelve la distancia absoluta (sin signo) entre el número y la media
    return array.filter((n) => Math.abs(n - media) <= limite);
}
