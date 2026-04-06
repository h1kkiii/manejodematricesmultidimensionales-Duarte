// ============================================================
//   SISTEMA DE GESTIÓN DE CALIFICACIONES - JavaScript
//   Estructura: matrices multidimensionales (listas de listas)
// ============================================================

import readline from 'readline';

// ── Datos iniciales ──────────────────────────────────────────
let alumnos = [
  ['Juan',  [['Matematicas', 8], ['Lengua', 9], ['Sociales', 7], ['Naturales', 7]]],
  ['Ana',   [['Lengua', 9], ['Matematicas', 10], ['Sociales', 8], ['Naturales', 6]]],
  ['Luis',  [['Lengua', 6], ['Sociales', 8], ['Matematicas', 7], ['Naturales', 6]]],
  ['María', [['Lengua', 9], ['Sociales', 10], ['Naturales', 10], ['Matematicas', 9]]]
];

// ── Interfaz readline ────────────────────────────────────────
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const preguntar = (msg) => new Promise(resolve => rl.question(msg, resolve));

// ── Utilidades ───────────────────────────────────────────────

function limpiarPantalla() {
  console.clear();
}

function linea(char = '─', largo = 52) {
  console.log(char.repeat(largo));
}

function titulo(texto) {
  linea('═');
  console.log(`  ${texto}`);
  linea('═');
}

// Busca un alumno por nombre (case-insensitive). Devuelve el índice o -1.
function buscarAlumno(nombre) {
  return alumnos.findIndex(a => a[0].toLowerCase() === nombre.toLowerCase());
}

// Busca una materia dentro de la lista de materias de un alumno. Devuelve índice o -1.
function buscarMateria(materias, nombreMateria) {
  return materias.findIndex(m => m[0].toLowerCase() === nombreMateria.toLowerCase());
}

// Calcula el promedio de un alumno dado su índice en la matriz.
function calcularPromedio(idxAlumno) {
  const materias = alumnos[idxAlumno][1];
  if (materias.length === 0) return 0;
  const suma = materias.reduce((acc, m) => acc + m[1], 0);
  return (suma / materias.length).toFixed(2);
}

// Valida que una nota sea un número entre 1 y 10.
async function pedirNota(prompt) {
  while (true) {
    const input = await preguntar(prompt);
    const nota = parseFloat(input);
    if (!isNaN(nota) && nota >= 1 && nota <= 10) return nota;
    console.log('  ⚠  La nota debe ser un número entre 1 y 10.');
  }
}

// ── 1. Ver alumnos ───────────────────────────────────────────

function verAlumnos() {
  limpiarPantalla();
  titulo('  LISTADO DE ALUMNOS');

  if (alumnos.length === 0) {
    console.log('  No hay alumnos registrados.');
    return;
  }

  alumnos.forEach((alumno, i) => {
    console.log(`\n  ${i + 1}. ${alumno[0]}`);
    linea('─', 40);
    alumno[1].forEach(m => {
      console.log(`     • ${m[0].padEnd(15)} Nota: ${m[1]}`);
    });
    console.log(`     ${'Promedio:'.padEnd(15)} ${calcularPromedio(i)}`);
  });
  linea();
}

// ── 2. Agregar alumno ────────────────────────────────────────

async function agregarAlumno() {
  limpiarPantalla();
  titulo('  AGREGAR ALUMNO');

  const nombre = (await preguntar('  Nombre del alumno: ')).trim();
  if (!nombre) { console.log('  ⚠  El nombre no puede estar vacío.'); return; }

  const idx = buscarAlumno(nombre);

  if (idx !== -1) {
    // ── Alumno ya existe ────────────────────────────────────
    console.log(`\n  ⚠  El alumno "${alumnos[idx][0]}" ya está registrado.`);
    console.log('  ¿Qué desea hacer?\n  1. Modificar la nota de una materia\n  2. Agregar una nueva materia\n  3. Cancelar');
    const op = (await preguntar('  Opción: ')).trim();

    if (op === '1') {
      await modificarNota(idx);
    } else if (op === '2') {
      await agregarMateria(idx);
    } else {
      console.log('  Operación cancelada.');
    }
    return;
  }

  // ── Alumno nuevo ────────────────────────────────────────
  alumnos.push([nombre, []]);
  const idxNuevo = alumnos.length - 1;

  console.log(`\n  Alumno "${nombre}" creado. Ahora ingrese las materias.`);
  console.log('  (Deje el nombre de la materia en blanco para terminar)\n');

  while (true) {
    const materia = (await preguntar('  Materia: ')).trim();
    if (!materia) break;
    const nota = await pedirNota(`  Nota para ${materia}: `);
    alumnos[idxNuevo][1].push([materia, nota]);
    console.log(`  ✓ Agregado: ${materia} - ${nota}`);
  }

  console.log(`\n  ✓ Alumno "${nombre}" registrado con ${alumnos[idxNuevo][1].length} materia(s).`);
}

// ── 3. Agregar o modificar notas ─────────────────────────────

async function gestionNotas() {
  limpiarPantalla();
  titulo('  AGREGAR / MODIFICAR NOTAS');

  const nombre = (await preguntar('  Nombre del alumno: ')).trim();
  const idx = buscarAlumno(nombre);

  if (idx === -1) {
    console.log(`  ⚠  No existe ningún alumno llamado "${nombre}".`);
    return;
  }

  await menuMateriaAlumno(idx);
}

async function menuMateriaAlumno(idx) {
  const nombreAlumno = alumnos[idx][0];
  console.log(`\n  Alumno: ${nombreAlumno}`);
  console.log('  1. Modificar nota de materia existente');
  console.log('  2. Agregar nueva materia');
  console.log('  3. Cancelar');
  const op = (await preguntar('  Opción: ')).trim();

  if (op === '1') {
    await modificarNota(idx);
  } else if (op === '2') {
    await agregarMateria(idx);
  }
}

async function modificarNota(idx) {
  const materias = alumnos[idx][1];
  console.log(`\n  Materias de ${alumnos[idx][0]}:`);
  materias.forEach((m, i) => console.log(`  ${i + 1}. ${m[0]} - Nota actual: ${m[1]}`));

  const nombreMateria = (await preguntar('  Nombre de la materia a modificar: ')).trim();
  const idxM = buscarMateria(materias, nombreMateria);

  if (idxM === -1) {
    console.log(`  ⚠  La materia "${nombreMateria}" no existe. ¿Desea agregarla? (s/n)`);
    const resp = (await preguntar('  ')).trim().toLowerCase();
    if (resp === 's') {
      const nota = await pedirNota(`  Nota para ${nombreMateria}: `);
      materias.push([nombreMateria, nota]);
      console.log(`  ✓ Materia "${nombreMateria}" agregada con nota ${nota}.`);
    }
    return;
  }

  const notaVieja = materias[idxM][1];
  const notaNueva = await pedirNota(`  Nueva nota para ${materias[idxM][0]} (actual: ${notaVieja}): `);
  alumnos[idx][1][idxM][1] = notaNueva;
  console.log(`  ✓ Nota actualizada: ${materias[idxM][0]} → ${notaNueva}`);
}

async function agregarMateria(idx) {
  const materias = alumnos[idx][1];
  const nombreMateria = (await preguntar('  Nombre de la nueva materia: ')).trim();
  if (!nombreMateria) { console.log('  ⚠  El nombre no puede estar vacío.'); return; }

  const idxM = buscarMateria(materias, nombreMateria);
  if (idxM !== -1) {
    console.log(`  ⚠  La materia "${materias[idxM][0]}" ya existe. ¿Desea modificar su nota? (s/n)`);
    const resp = (await preguntar('  ')).trim().toLowerCase();
    if (resp === 's') {
      const nota = await pedirNota(`  Nueva nota: `);
      alumnos[idx][1][idxM][1] = nota;
      console.log(`  ✓ Nota actualizada.`);
    }
    return;
  }

  const nota = await pedirNota(`  Nota para ${nombreMateria}: `);
  materias.push([nombreMateria, nota]);
  console.log(`  ✓ Materia "${nombreMateria}" agregada con nota ${nota}.`);
}

// ── BONUS: Estadísticas ──────────────────────────────────────

function mostrarEstadisticas() {
  limpiarPantalla();
  titulo('  ESTADÍSTICAS Y PROMEDIOS');

  if (alumnos.length === 0) { console.log('  No hay alumnos registrados.'); return; }

  // Construir array auxiliar con promedios para ordenar (sin modificar la matriz original)
  const conPromedios = alumnos.map((a, i) => [a[0], parseFloat(calcularPromedio(i))]);
  conPromedios.sort((a, b) => b[1] - a[1]); // Orden descendente

  console.log('\n  Ranking por promedio:\n');
  conPromedios.forEach((a, i) => {
    const medalla = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '  ';
    console.log(`  ${medalla}  ${String(i + 1).padStart(2)}. ${a[0].padEnd(12)} Promedio: ${a[1].toFixed(2)}`);
  });

  linea();
  const mejor = conPromedios[0];
  console.log(`\n  ⭐  Mejor promedio: ${mejor[0]} con ${mejor[1].toFixed(2)}`);
  linea();
}

// ── Menú principal ───────────────────────────────────────────

async function menuPrincipal() {
  while (true) {
    limpiarPantalla();
    titulo('  SISTEMA DE CALIFICACIONES');
    console.log('  1. Ver alumnos');
    console.log('  2. Agregar alumno');
    console.log('  3. Agregar o modificar notas');
    console.log('  4. Estadísticas y ranking');
    console.log('  5. Salir');
    linea();

    const op = (await preguntar('  Seleccione una opción: ')).trim();

    switch (op) {
      case '1': verAlumnos(); break;
      case '2': await agregarAlumno(); break;
      case '3': await gestionNotas(); break;
      case '4': mostrarEstadisticas(); break;
      case '5':
        limpiarPantalla();
        console.log('\n  ¡Hasta luego!\n');
        rl.close();
        process.exit(0);
      default:
        console.log('  ⚠  Opción inválida.');
    }

    await preguntar('\n  Presione ENTER para continuar...');
  }
}

// ── Inicio ───────────────────────────────────────────────────
menuPrincipal();
