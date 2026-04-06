# 📚 Sistema de Gestión de Calificaciones

Programa de consola desarrollado en **JavaScript (Node.js)** que permite gestionar las calificaciones de alumnos utilizando **matrices multidimensionales** (listas dentro de listas).

---

## 🚀 Requisitos

- [Node.js](https://nodejs.org/) versión 14 o superior

Para verificar si lo tenés instalado:

```bash
node --version
```

---

## ▶️ Cómo ejecutar

```bash
node calificaciones.js
```

---

## 🗂️ Estructura de datos

Los datos se almacenan en una matriz multidimensional con el siguiente formato:

```javascript
[
  ['Juan',  [['Matematicas', 8], ['Lengua', 9], ['Sociales', 7], ['Naturales', 7]]],
  ['Ana',   [['Lengua', 9], ['Matematicas', 10], ['Sociales', 8], ['Naturales', 6]]],
  ['Luis',  [['Lengua', 6], ['Sociales', 8], ['Matematicas', 7], ['Naturales', 6]]],
  ['María', [['Lengua', 9], ['Sociales', 10], ['Naturales', 10], ['Matematicas', 9]]]
]
```

Cada elemento de la matriz principal es un alumno representado como:

```
[ nombre, [ [materia, nota], [materia, nota], ... ] ]
```

> No se utilizan objetos, bases de datos ni ningún tipo de interfaz gráfica.

---

## 📋 Menú principal

Al iniciar el programa se muestra el siguiente menú:

```
══════════════════════════════════════════════════════
  SISTEMA DE CALIFICACIONES
══════════════════════════════════════════════════════
  1. Ver alumnos
  2. Agregar alumno
  3. Agregar o modificar notas
  4. Estadísticas y ranking
  5. Salir
```

---

## ⚙️ Funcionalidades

### 1. Ver alumnos
Muestra el listado completo de alumnos con sus materias, notas y promedio individual.

```
  1. Juan
  ────────────────────────────────────────
     • Matematicas     Nota: 8
     • Lengua          Nota: 9
     • Sociales        Nota: 7
     • Naturales       Nota: 7
     Promedio:         7.75
```

### 2. Agregar alumno
Permite registrar un nuevo alumno con sus materias y notas.

- Si el **nombre ya existe**, informa al usuario y ofrece:
  - Modificar la nota de una materia existente
  - Agregar una nueva materia
- Si el **nombre es nuevo**, permite cargar todas las materias de una vez (dejá el campo vacío para terminar).

### 3. Agregar o modificar notas
Busca un alumno por nombre y permite:

- **Modificar** la nota de una materia que ya existe
- **Agregar** una nueva materia con su nota
- Si se intenta modificar una materia que no existe, ofrece agregarla
- Si se intenta agregar una materia que ya existe, ofrece modificar su nota

### 4. Estadísticas y ranking ⭐
Calcula el promedio de todos los alumnos, los ordena de mayor a menor y muestra al ganador:

```
  Ranking por promedio:

  🥇   1. María        Promedio: 9.50
  🥈   2. Ana          Promedio: 8.25
  🥉   3. Juan         Promedio: 7.75
       4. Luis         Promedio: 6.75

  ⭐  Mejor promedio: María con 9.50
```

### 5. Salir
Cierra el programa limpiamente.

---

## ✅ Validaciones

| Validación | Detalle |
|---|---|
| Nota fuera de rango | Solo acepta números entre **1 y 10** |
| Nombre vacío | No permite registrar alumnos o materias sin nombre |
| Alumno duplicado | Detecta el nombre sin distinguir mayúsculas/minúsculas |
| Materia duplicada | Detecta la materia sin distinguir mayúsculas/minúsculas |

---

## 📁 Archivos del proyecto

```
calificaciones.js   →  Código fuente principal
README.md           →  Este archivo
```

---

## 🔧 Tecnologías utilizadas

- **JavaScript** (ES2020+)
- **Node.js** — módulo `readline` para la interacción por consola
- **Programación asincrónica** con `async/await`
- **Sin dependencias externas** — no requiere `npm install`
