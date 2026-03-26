# Aprendiendo TypeScript

Repositorio de ejercicios prácticos para aprender TypeScript, organizado por módulos.

## Estructura

```
typescript/
├── modulo-1/
│   ├── src/
│   │   ├── math-utils.ts   # Funciones de estadística
│   │   └── index.ts        # Punto de entrada con ejemplos de uso
│   └── dist/               # Código compilado (JS generado por tsc)
│       ├── math-utils.js
│       └── index.js
├── tsconfig.json
└── package.json
```

## Requisitos

- Node.js 18+
- npm

## Instalación

```bash
npm install
```

## Módulo 1 — Utilidades matemáticas

Implementación de funciones estadísticas básicas con tipado estricto.

### Funciones (`math-utils.ts`)

| Función | Descripción | Retorno si array vacío |
|---|---|---|
| `calcularMedia(array)` | Media aritmética | `null` |
| `calcularMediana(array)` | Valor central del array ordenado | `null` |
| `filtrarAtipicos(array, limite)` | Elimina valores alejados de la media más de `limite` | `[]` |

### Ejemplo de uso

```typescript
import { calcularMedia, calcularMediana, filtrarAtipicos } from "./math-utils.js";

const datos = [4, 8, 15, 16, 23, 42, 100];

calcularMedia(datos);            // 29.71...
calcularMediana(datos);          // 16
filtrarAtipicos(datos, 20);      // [4, 8, 15, 16, 23, 42]
```

## Configuración

- **TypeScript** `6.x` con modo `strict` activado
- **Target**: `ES2022`, módulos `NodeNext`
- **tsx** para ejecutar TypeScript directamente sin compilar

## Scripts

```bash
# Compilar
npx tsc

# Ejecutar directamente (sin compilar)
npx tsx modulo-1/src/index.ts

# Ejecutar el JS compilado
node modulo-1/dist/index.js
```
