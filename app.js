// Función para controlar el contador de ingresos diario
function controlarContadorDiario() {
    const hoy = new Date().toLocaleDateString(); // Obtiene la fecha de hoy (ej: "20/6/2026")
    
    // Revisamos si ya tenemos guardada la fecha de la última visita en la memoria del navegador
    let ultimaFechaGuardada = localStorage.getItem('contador_fecha');
    let visitasActuales;

    if (ultimaFechaGuardada !== hoy) {
        // Si la fecha es diferente (es un nuevo día), reiniciamos el contador obligatoriamente a 500
        visitasActuales = 100;
        localStorage.setItem('contador_fecha', hoy);
        localStorage.setItem('contador_visitas', visitasActuales);
    } else {
        // Si seguimos en el mismo día, leemos las visitas que ya venían acumulándose
        visitasActuales = parseInt(localStorage.getItem('contador_visitas')) || 100;
    }

    // Mostramos el número inicial en la pantalla
    const elementoContador = document.getElementById('numero-visitas');
    if (elementoContador) {
        elementoContador.innerText = visitasActuales;

        // SIMULACIÓN EN VIVO: Cada ciertos segundos, sumamos un nuevo ingreso aleatorio
        setInterval(() => {
            visitasActuales += Math.floor(Math.random() * 3) + 1; // Suma entre 1 y 3 visitas nuevas
            elementoContador.innerText = visitasActuales;
            localStorage.setItem('contador_visitas', visitasActuales); // Lo guarda para que no se pierda al recargar
        }, 7000); // Se actualiza de forma orgánica cada 7 segundos
    }
}

// Ejecutamos la función apenas se carga la página de inicio
window.onload = function() {
    controlarContadorDiario();
};