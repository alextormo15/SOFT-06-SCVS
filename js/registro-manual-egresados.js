const identificacion = document.getElementById("identificacion");
const nombreCompleto = document.getElementById("nombre-completo");
const correoElectronico = document.getElementById("correo");
const numeroTelefono = document.getElementById("telefono");
const fecha = document.getElementById("fecha-registro");

const btnRegistrarUsuario = document.getElementById("guardar-egresado");

const inputsRequeridos = document.querySelectorAll("input[required]");

function validarCedula(numeroCedula){
    return /^[0-9]{9}$/.test(numeroCedula)
}

function validarNombreCompleto(nombre) {
    return nombre.length >= 3;
}

function validarCorreo(correo) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

function validarTelefono(telefono) {
    return /^[0-9]{8,12}$/.test(telefono);
}

function establecerFechaActual() {
    const hoy = new Date();
    const anio = hoy.getFullYear();

    const mes = String(hoy.getMonth() + 1).padStart(2, '0'); 
    const dia = String(hoy.getDate()).padStart(2, '0');

    fecha.value = `${anio}-${mes}-${dia}`;
}

function resaltarCamposVacios() {
    let error = false;

    // Identificación
    const cedula = identificacion.value.trim();
    if (!validarCedula(cedula)) {
        identificacion.classList.add("input-error");
        error = true;
    } else {
        identificacion.classList.remove("input-error");
    }

    // Nombre
    const nombre = nombreCompleto.value.trim();
    if (!validarNombreCompleto(nombre)) {
        nombreCompleto.classList.add("input-error");
        error = true;
    } else {
        nombreCompleto.classList.remove("input-error");
    }

    // Correo
    const correo = correoElectronico.value.trim();
    if (!validarCorreo(correo)) {
        correoElectronico.classList.add("input-error");
        error = true;
    } else {
        correoElectronico.classList.remove("input-error");
    }

    // Teléfono
    const telefono = numeroTelefono.value.trim();
    if (!validarTelefono(telefono)) {
        numeroTelefono.classList.add("input-error");
        error = true;
    } else {
        numeroTelefono.classList.remove("input-error");
    }

    return error;
}

establecerFechaActual();

function validarCamposVacios() {
    const error = resaltarCamposVacios();
    if (error) {
        Swal.fire({
            title: "No se puede registrar el egresado",
            text: "Complete los campos resaltados.",
            icon: "warning",
            confirmButtonText: "Aceptar"
        });
    } else {
        Swal.fire({
            title: "Egresado registrado correctamente",
            text: "Los datos han sido guardados correctamente.",
            icon: "success",
            confirmButtonText: "Aceptar"
        });
    }

    return !error
}

function crearCuenta(){
    const informacionRequerida = validarCamposVacios();

    if (informacionRequerida){
        const usuario = {
            identificacion: identificacion.value,
            nombre: nombreCompleto.value,
            correo: correoElectronico.value,
            telefono: numeroTelefono.value,
            fecha: fecha.value
        };

        localStorage.setItem("usuario", JSON.stringify(usuarios));

        const usuarioGuardadoLS = JSON.parse(localStorage.getItem("usuarios"));

        if (usuario) {
            console.log(usuarioGuardadoLS.nombre);
            console.log(usuarioGuardadoLS.correo);
        }
    }
}

btnRegistrarUsuario.addEventListener("click", crearCuenta);