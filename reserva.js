function reservar(actividad, dia, onUpdate) {
    if (actividad.plazas <= 0) {
        alert("Lo sentimos, esta actividad ya no tiene plazas disponibles.");
        return;
    }

    const nombre = prompt("Ingrese su nombre:");
    const apellido = prompt("Ingrese su apellido:");
    const edad = prompt("Ingrese su edad:");
    const correo = prompt("Ingrese su correo electrónico:");

    if (!nombre || !apellido || !edad || !correo) {
        alert("Por favor, complete todos los campos antes de continuar.");
        return;
    }

    const codigoReserva = generarCodigoUnico();

    actividad.plazas -= 1;

    const reserva = {
        nombre,
        apellido,
        edad,
        dia,
        actividad: actividad.nombre,
        horario: actividad.horario,
        codigoReserva,
        correo
    };

    generarArchivoTexto(reserva);
    alert(`Reserva confirmada para ${reserva.actividad}. Código: ${codigoReserva}`);

    if (typeof onUpdate === "function") {
        onUpdate();
    }
}

function generarCodigoUnico() {
    const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numeros = "0123456789";
    let codigo = "";

    for (let i = 0; i < 3; i += 1) {
        codigo += letras.charAt(Math.floor(Math.random() * letras.length));
    }

    for (let j = 0; j < 3; j += 1) {
        codigo += numeros.charAt(Math.floor(Math.random() * numeros.length));
    }

    return codigo;
}

function generarArchivoTexto(reserva) {
    const datosCompletos = reserva.nombre && reserva.apellido && reserva.edad && reserva.actividad
        && reserva.horario && reserva.codigoReserva && reserva.correo;

    if (!datosCompletos) {
        alert("Error al generar el archivo. Por favor, complete todos los campos.");
        return;
    }

    const texto = `Detalles de la Reserva:\n\nNombre: ${reserva.nombre}\nApellido: ${reserva.apellido}\nEdad: ${reserva.edad}\nDía: ${reserva.dia}\nActividad: ${reserva.actividad}\nHorario: ${reserva.horario}\nCódigo de reserva: ${reserva.codigoReserva}\nCorreo: ${reserva.correo}`;

    const blob = new Blob([texto], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.download = `reserva-${reserva.actividad.toLowerCase()}.txt`;
    link.click();
}
