# Documentación del modelo de datos

## Estructura del proyecto

```
src/
├── domain/
│   └── types/
│       ├── interfaces.ts   → Interfaces de dominio
│       └── matricula.ts    → Unión discriminada y generarReporte
└── services/
    └── api-client.ts       → Clase ApiClient con llamadas simuladas
```

---

## Interfaces de dominio

### ¿Por qué `interface` y no `type`?

Tanto `interface` como `type` permiten definir la forma de un objeto, pero se eligió `interface` por dos razones:

1. **Legibilidad**: deja claro que estamos describiendo una entidad del dominio, no un alias de tipo.
2. **Extensibilidad**: las interfaces pueden extenderse con `extends`, lo que facilita añadir nuevas entidades en el futuro.

### ¿Por qué `readonly` en los IDs?

El `id` de una entidad identifica de forma única a ese objeto. Una vez asignado, no debería cambiar nunca. Con `readonly` TypeScript lanza un error en tiempo de compilación si alguien intenta modificarlo, evitando bugs difíciles de detectar.

```ts
const estudiante: IEstudiante = { id: "1", nombre: "Ana", ... };
estudiante.id = "2"; // ❌ Error: no se puede asignar a una propiedad de solo lectura
```

---

## Unión Discriminada: `EstadoMatricula`

Una matrícula puede estar en tres estados completamente distintos, cada uno con sus propios datos. Se eligió una **unión discriminada** porque:

- Obliga a manejar todos los casos posibles.
- TypeScript infiere el tipo exacto en cada rama del `switch`, dando acceso solo a las propiedades que corresponden.

```ts
switch (estado.tipo) {
  case "ACTIVA":
    // TypeScript sabe que estado es MatriculaActiva
    // y permite acceder a estado.asignaturas
}
```

Si se añadiera un nuevo estado en el futuro, TypeScript avisaría de que no está cubierto en el `switch`.

---

## Genéricos: `RespuestaAPI<T>` y `obtenerRecurso<T>`

Las respuestas de red siempre tienen la misma estructura (código de estado, éxito, datos, errores), pero el contenido de `datos` cambia según el recurso solicitado.

Con un genérico `<T>` se abstrae esa lógica en una sola interfaz reutilizable:

```ts
// Sin genéricos necesitaríamos una interfaz por cada tipo:
interface RespuestaEstudiante { datos: IEstudiante; ... }
interface RespuestaAsignatura { datos: IAsignatura; ... }

// Con genéricos, una sola interfaz sirve para todo:
interface RespuestaAPI<T> { datos: T; ... }
```

El método `obtenerRecurso<T>` aplica el mismo principio: una sola función maneja cualquier tipo de recurso, y TypeScript garantiza que el tipo devuelto es correcto en cada llamada.

---

## Compilación

Al compilar con `npx tsc`, TypeScript genera archivos `.js` en `modulo-2/dist`. Es importante entender qué ocurre con cada tipo de archivo:

- **`interfaces.js`** → solo contiene `export {}`. Las interfaces y tipos de TypeScript no existen en JavaScript, por lo que desaparecen completamente al compilar.
- **`matricula.js`** → conserva la función `generarReporte` y los datos de la unión discriminada que sí tienen representación en JS.
- **`api-client.js`** → conserva toda la lógica de la clase: los arrays simulados, el `setTimeout` y los métodos. Los genéricos (`<T>`) y los `as T` desaparecen porque son solo información de tipos.
