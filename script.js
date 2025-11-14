// ===================================
// VARIABLES GLOBALES
// ===================================

let estudiantes = [];

// ===================================
// NAVEGACIÓN ENTRE SECCIONES
// ===================================

function mostrarSeccion(id) {
    // Ocultar todas las secciones
    const secciones = document.querySelectorAll('.section');
    secciones.forEach(s => s.classList.remove('active'));
    
    // Remover clase active de todos los botones
    const botones = document.querySelectorAll('.nav-btn');
    botones.forEach(b => b.classList.remove('active'));
    
    // Mostrar sección seleccionada
    document.getElementById(id).classList.add('active');
    
    // Activar botón correspondiente
    event.target.classList.add('active');
}

// ===================================
// FUNCIONES AUXILIARES
// ===================================

function mostrarError(elementoId, mensaje) {
    document.getElementById(elementoId).innerHTML = 
        `<div class="error">❌ ${mensaje}</div>`;
}

// ===================================
// ESTRUCTURA SECUENCIAL
// Ejemplo: Calculadora de Promedio
// ===================================

function calcularPromedio() {
    // PASO 1: ENTRADA - Obtener datos del formulario
    const nombre = document.getElementById('nombreEstudiante').value;
    const n1 = parseFloat(document.getElementById('nota1').value);
    const n2 = parseFloat(document.getElementById('nota2').value);
    const n3 = parseFloat(document.getElementById('nota3').value);
    
    // Validación de datos
    if (!nombre || isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        mostrarError('resultadoPromedio', 'Por favor complete todos los campos correctamente');
        return;
    }
    
    // PASO 2: PROCESAMIENTO - Calcular promedio
    const suma = n1 + n2 + n3;
    const promedio = suma / 3;
    
    // PASO 3: SALIDA - Mostrar resultado
    document.getElementById('resultadoPromedio').innerHTML = `
        <div class="resultado">
            <h4>✅ Resultado del Cálculo</h4>
            <p><strong>Estudiante:</strong> ${nombre}</p>
            <p><strong>Nota 1:</strong> ${n1.toFixed(1)}</p>
            <p><strong>Nota 2:</strong> ${n2.toFixed(1)}</p>
            <p><strong>Nota 3:</strong> ${n3.toFixed(1)}</p>
            <p><strong>Suma Total:</strong> ${suma.toFixed(2)}</p>
            <p><strong>Promedio Final:</strong> ${promedio.toFixed(2)}</p>
        </div>
    `;
}

// ===================================
// ESTRUCTURA CONDICIONAL
// Ejemplo: Sistema de Evaluación
// ===================================

function evaluar() {
    // Obtener datos
    const nombre = document.getElementById('nombreEval').value;
    const nota = parseFloat(document.getElementById('notaFinal').value);
    const asistencia = parseFloat(document.getElementById('asistencia').value);
    
    // Validación
    if (!nombre || isNaN(nota) || isNaN(asistencia)) {
        mostrarError('resultadoEval', 'Por favor complete todos los campos correctamente');
        return;
    }
    
    let estado, mensaje, color;
    
    // CONDICIONAL MÚLTIPLE: Evaluar según criterios
    if (nota >= 4.5 && asistencia >= 90) {
        estado = "EXCELENTE";
        mensaje = "¡Felicitaciones! Desempeño sobresaliente. Eres un ejemplo para tus compañeros.";
        color = "#1b5e20";
    } else if (nota >= 3.5 && asistencia >= 80) {
        estado = "APROBADO";
        mensaje = "Buen trabajo. Has demostrado compromiso y dedicación.";
        color = "#2e7d32";
    } else if (nota >= 3.0 && asistencia >= 70) {
        estado = "APROBADO CON OBSERVACIONES";
        mensaje = "Has aprobado, pero necesitas mejorar tu constancia y asistencia.";
        color = "#f57c00";
    } else if (nota >= 3.0 && asistencia < 70) {
        estado = "REPROBADO POR INASISTENCIA";
        mensaje = "Aunque tu nota es aceptable, tu asistencia no cumple el mínimo requerido (70%).";
        color = "#d32f2f";
    } else {
        estado = "REPROBADO";
        mensaje = "Requieres un plan de mejoramiento académico. Hablemos sobre cómo apoyarte.";
        color = "#d32f2f";
    }
    
    // Mostrar resultado
    document.getElementById('resultadoEval').innerHTML = `
        <div class="resultado" style="border-left-color: ${color}">
            <h4 style="color: ${color}">${estado}</h4>
            <p><strong>Estudiante:</strong> ${nombre}</p>
            <p><strong>Nota Final:</strong> ${nota.toFixed(2)}</p>
            <p><strong>Asistencia:</strong> ${asistencia}%</p>
            <p><strong>Retroalimentación:</strong> ${mensaje}</p>
        </div>
    `;
}

// ===================================
// ESTRUCTURA REPETITIVA (CICLOS)
// Ejemplo: Procesamiento de Grupo
// ===================================

function procesarNotas() {
    // Obtener entrada
    const input = document.getElementById('listaNotas').value;
    
    if (!input.trim()) {
        mostrarError('resultadoNotas', 'Por favor ingrese las calificaciones');
        return;
    }
    
    // Convertir texto a arreglo de números
    const notas = input.split(',')
                       .map(n => parseFloat(n.trim()))
                       .filter(n => !isNaN(n));
    
    if (notas.length === 0) {
        mostrarError('resultadoNotas', 'No se encontraron calificaciones válidas');
        return;
    }
    
    // Variables para estadísticas
    let suma = 0;
    let aprobados = 0;
    let reprobados = 0;
    let notaMasAlta = notas[0];
    let notaMasBaja = notas[0];
    
    // CICLO FOR: Procesar cada nota del arreglo
    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
        
        // Condicional dentro del ciclo
        if (notas[i] >= 3.0) {
            aprobados++;
        } else {
            reprobados++;
        }
        
        // Buscar máximo y mínimo
        if (notas[i] > notaMasAlta) notaMasAlta = notas[i];
        if (notas[i] < notaMasBaja) notaMasBaja = notas[i];
    }
    
    // Calcular promedio
    const promedio = suma / notas.length;
    const porcentajeAprobados = (aprobados / notas.length * 100).toFixed(1);
    
    // Mostrar resultados
    document.getElementById('resultadoNotas').innerHTML = `
        <div class="resultado">
            <h4>📊 Análisis Estadístico del Grupo</h4>
            <div class="stat-box">📚 Total de estudiantes: ${notas.length}</div>
            <div class="stat-box">📈 Promedio general: ${promedio.toFixed(2)}</div>
            <div class="stat-box">🏆 Nota más alta: ${notaMasAlta.toFixed(2)}</div>
            <div class="stat-box">📉 Nota más baja: ${notaMasBaja.toFixed(2)}</div>
            <div class="stat-box" style="background: #388e3c">
                ✅ Aprobados: ${aprobados} (${porcentajeAprobados}%)
            </div>
            <div class="stat-box" style="background: #d32f2f">
                ❌ Reprobados: ${reprobados}
            </div>
        </div>
    `;
}

// ===================================
// ARREGLOS (ARRAYS)
// Ejemplo: Gestión de Estudiantes
// ===================================

function agregarEstudiante() {
    // Obtener datos
    const nombre = document.getElementById('nombreAgregar').value;
    const grado = document.getElementById('gradoAgregar').value;
    const promedio = parseFloat(document.getElementById('promedioAgregar').value);
    
    // Validación
    if (!nombre || isNaN(promedio)) {
        alert('❌ Por favor complete todos los campos correctamente');
        return;
    }
    
    // Crear objeto estudiante
    const estudiante = {
        nombre: nombre,
        grado: grado,
        promedio: promedio
    };
    
    // Agregar al arreglo (push)
    estudiantes.push(estudiante);
    
    // Limpiar campos
    document.getElementById('nombreAgregar').value = '';
    document.getElementById('promedioAgregar').value = '';
    
    alert(`✅ Estudiante ${nombre} agregado exitosamente`);
}

function mostrarEstudiantes() {
    // Validar que haya estudiantes
    if (estudiantes.length === 0) {
        mostrarError('resultadoEstudiantes', 'No hay estudiantes registrados. Agregue al menos uno.');
        return;
    }
    
    // Construir HTML con lista
    let html = '<div class="resultado"><h4>📋 Lista de Estudiantes</h4><ul class="lista-resultados">';
    
    // Ciclo para mostrar cada estudiante
    for (let i = 0; i < estudiantes.length; i++) {
        html += `
            <li>
                <strong>${i + 1}.</strong> ${estudiantes[i].nombre} - 
                Grado: ${estudiantes[i].grado} - 
                Promedio: ${estudiantes[i].promedio.toFixed(2)}
            </li>
        `;
    }
    
    html += '</ul></div>';
    document.getElementById('resultadoEstudiantes').innerHTML = html;
}

function ordenarPorPromedio() {
    if (estudiantes.length === 0) {
        alert('❌ No hay estudiantes para ordenar');
        return;
    }
    
    // Ordenar arreglo de mayor a menor promedio
    estudiantes.sort((a, b) => b.promedio - a.promedio);
    
    // Mostrar lista ordenada
    mostrarEstudiantes();
}

// ===================================
// ALGORITMO DE BÚSQUEDA
// Ejemplo: Búsqueda Lineal
// ===================================

function buscarEstudiante() {
    // Validar que haya estudiantes
    if (estudiantes.length === 0) {
        mostrarError('resultadoBusqueda', 'No hay estudiantes registrados para buscar');
        return;
    }
    
    // Obtener criterios de búsqueda
    const criterio = document.getElementById('criterioBusqueda').value;
    const valor = document.getElementById('valorBusqueda').value;
    
    if (!valor.trim()) {
        mostrarError('resultadoBusqueda', 'Por favor ingrese un valor de búsqueda');
        return;
    }
    
    let resultados = [];
    
    // BÚSQUEDA LINEAL: Revisar cada elemento
    for (let i = 0; i < estudiantes.length; i++) {
        let coincide = false;
        
        // Evaluar según criterio
        if (criterio === 'nombre') {
            // Búsqueda parcial en nombre (case insensitive)
            coincide = estudiantes[i].nombre
                .toLowerCase()
                .includes(valor.toLowerCase());
        } else if (criterio === 'grado') {
            // Búsqueda exacta de grado
            coincide = estudiantes[i].grado === valor;
        } else if (criterio === 'promedio') {
            // Búsqueda por promedio mínimo
            coincide = estudiantes[i].promedio >= parseFloat(valor);
        }
        
        // Agregar a resultados si coincide
        if (coincide) {
            resultados.push(estudiantes[i]);
        }
    }
    
    // Mostrar resultados
    if (resultados.length === 0) {
        mostrarError('resultadoBusqueda', 'No se encontraron estudiantes con ese criterio');
        return;
    }
    
    let html = `<div class="resultado">
                    <h4>🔍 Resultados de Búsqueda (${resultados.length} encontrado(s))</h4>
                    <ul class="lista-resultados">`;
    
    for (let i = 0; i < resultados.length; i++) {
        html += `
            <li>
                ${resultados[i].nombre} - 
                Grado: ${resultados[i].grado} - 
                Promedio: ${resultados[i].promedio.toFixed(2)}
            </li>
        `;
    }
    
    html += '</ul></div>';
    document.getElementById('resultadoBusqueda').innerHTML = html;
}

// ===================================
// ALGORITMO DE ORDENAMIENTO
// Ejemplo: Sort con comparadores
// ===================================

function ordenarEstudiantes() {
    // Validar que haya estudiantes
    if (estudiantes.length === 0) {
        mostrarError('resultadoOrden', 'No hay estudiantes para ordenar. Agregue estudiantes primero.');
        return;
    }
    
    // Obtener criterios
    const criterio = document.getElementById('criterioOrden').value;
    const direccion = document.getElementById('direccionOrden').value;
    
    // ORDENAMIENTO con sort()
    estudiantes.sort((a, b) => {
        let comparacion;
        
        // Determinar tipo de comparación
        if (criterio === 'nombre') {
            // Comparación alfabética
            comparacion = a.nombre.localeCompare(b.nombre);
        } else if (criterio === 'promedio') {
            // Comparación numérica
            comparacion = a.promedio - b.promedio;
        } else if (criterio === 'grado') {
            // Comparación de grados
            comparacion = a.grado.localeCompare(b.grado);
        }
        
        // Invertir si es descendente
        return direccion === 'desc' ? -comparacion : comparacion;
    });
    
    // Mostrar lista ordenada
    let html = '<div class="resultado"><h4>📈 Estudiantes Ordenados</h4><ul class="lista-resultados">';
    
    for (let i = 0; i < estudiantes.length; i++) {
        html += `
            <li>
                <strong>${i + 1}.</strong> ${estudiantes[i].nombre} - 
                Grado: ${estudiantes[i].grado} - 
                Promedio: ${estudiantes[i].promedio.toFixed(2)}
            </li>
        `;
    }
    
    html += '</ul></div>';
    document.getElementById('resultadoOrden').innerHTML = html;
}

// ===================================
// INICIALIZACIÓN
// ===================================

console.log('✅ Sistema de Algoritmos Educativos cargado correctamente');
console.log('📚 Listo para demostrar estructuras algorítmicas');