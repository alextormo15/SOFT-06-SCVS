const nombreCompleto = document.getElementById("nombre");
const identificacion = document.getElementById("identificacion");
const correoElectronico = document.getElementById("correo");
const numeroTelefono = document.getElementById("telefono");
const contrasenna = document.getElementById("contrasenna");
const confirmar = document.getElementById("confirmar");
const escuelas = document.getElementById("escuelas");

const formulario = document.getElementById("fromPerfil");

const btnRegistrarUsuario = document.getElementById("guardar-formulario");
const btnMostrarContrasenna = document.getElementById("btnMostrarContrasenna");
const btnMostrarConfirmacion = document.getElementById("btnMostrarConfirmacion");
const iconoContrasenna = document.getElementById("iconoContrasenna");
const iconoConfirmacion = document.getElementById("iconoConfirmacion");

const inputsRequeridos = document.querySelectorAll("input[required]");

const btnPerfil = document.getElementById("btnPerfil");

function mostrarContrasenna(){
    if (contrasenna.type === "password") {

        contrasenna.type = "text";
        iconoContrasenna.classList.remove("fa-eye");
        iconoContrasenna.classList.add("fa-eye-slash");
        btnMostrarContrasenna.setAttribute("aria-label", "Ocultar contraseña");
        btnMostrarContrasenna.setAttribute("aria-pressed", "true");

    } else {
        contrasenna.type = "password";
        iconoContrasenna.classList.remove("fa-eye-slash");
        iconoContrasenna.classList.add("fa-eye");
        btnMostrarContrasenna.setAttribute("aria-label", "Mostrar contraseña");
        btnMostrarContrasenna.setAttribute("aria-pressed", "false");

    }
}

function mostrarConfirmacion(){
    if (confirmar.type === "password") {

        confirmar.type = "text";
        iconoConfirmacion.classList.remove("fa-eye");
        iconoConfirmacion.classList.add("fa-eye-slash");
        btnMostrarConfirmacion.setAttribute("aria-label", "Ocultar contraseña");
        btnMostrarConfirmacion.setAttribute("aria-pressed", "true");

    } else {
        confirmar.type = "password";
        iconoConfirmacion.classList.remove("fa-eye-slash");
        iconoConfirmacion.classList.add("fa-eye");
        btnMostrarConfirmacion.setAttribute("aria-label", "Mostrar contraseña");
        btnMostrarConfirmacion.setAttribute("aria-pressed", "false");

    }
}

function validarNombreCompleto(nombre) {
    return nombre.length >= 3;
}

function validarCedula(numeroCedula){
    return /^[0-9]{9}$/.test(numeroCedula)
}

function validarCorreo(correo) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

function validarTelefono(telefono) {
    return /^[0-9]{8,12}$/.test(telefono);
}

function validarContrasenna(contrasenna){
    return contrasenna.length >= 3;
}

function validarConfirmacion(confirmacion){
    return confirmacion.length >= 3;
}

function validarVerificacionContrasennas(contrasenna, confirmacion){
    return contrasenna==confirmacion;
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

    // Contraseña
    const contra = contrasenna.value.trim();
    if (!validarContrasenna(contra)) {
        contrasenna.classList.add("input-error");
        error = true;
    } else {
        contrasenna.classList.remove("input-error");
    }

    // Confirmacion
    const confir = confirmar.value.trim();
    if (!validarConfirmacion(confir)) {
        confirmar.classList.add("input-error");
        error = true;
    } else {
        confirmar.classList.remove("input-error");
    }

    // Verificacion de Contraseñas
    if (contra != "" && confir != ""){
        if (!validarVerificacionContrasennas(contra, confir)) {
            contrasenna.classList.add("input-error");
            confirmar.classList.add("input-error");
            error = true;
        } else {
            contrasenna.classList.remove("input-error");
            confirmar.classList.remove("input-error");
        }
    }

    return error;
}

function validarCamposVacios() {
    const error = resaltarCamposVacios();
    if (error) {
        Swal.fire({
            title: "No se puede actualizar la información",
            text: "Complete los campos resaltados.",
            icon: "warning",
            confirmButtonText: "Aceptar"
        });
    } else {
        Swal.fire({
            title: "Información actualizada correctamente",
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
        // Recuperar los usuarios si existen (para agregar el nuevo usuario a la lista)
        let usuarios = JSON.parse(localStorage.getItem("usuarios"));
        if (usuarios === null) { // Crear la lista de usuarios si no existen
            usuarios = [];
        }

        // Crear el nuevo usuario
        const nuevoUsuario = {
            identificacion: identificacion.value,
            nombre: nombre.value,
            contrasenna: contrasenna.value,
            correo: correo.value,
            telefono: telefono.value,
            escuelas: escuelas.value
        }; // Crear el objeto con la información a guardar 

        // Agregarlo al arreglo
        usuarios.push(nuevoUsuario);

        // Guardar la lista el LS
        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        // Limpiar el formulario
        formulario.reset();

        // Mostrar todos los usuarios
        console.log("Lista de usuarios:");

        for(let i = 0; i < usuarios.length; i++){

            console.log("Usuario " + (i + 1));
            console.log("Nombre: " + usuarios[i].nombre);
            console.log("Correo: " + usuarios[i].correo);
            console.log("-------------------------");
        }
    }
}

function rellenarEspacios(usuarioActual){    
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    for(let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].correo === usuarioActual) {
            nombreCompleto.value = usuarios[i].nombre;
            identificacion.value = usuarios[i].identificacion;
            correoElectronico.value = usuarios[i].correo;
            numeroTelefono.value = usuarios[i].telefono;
        }
    }
}

function perfil(){
    if (localStorage.getItem("sesionIniciada") != null){
        if(localStorage.getItem("sesionIniciada") == "true"){
            window.location.href = "perfil-egresado.html";
        } else {
            window.location.href = "inicio-sesion.html";
        }
    } else{
        localStorage.setItem("sesionIniciada", false);
    }
}

btnPerfil.addEventListener("click", perfil);
btnMostrarContrasenna.addEventListener("click", mostrarContrasenna);
btnMostrarConfirmacion.addEventListener("click", mostrarConfirmacion);
btnRegistrarUsuario.addEventListener("click", crearCuenta);

if (localStorage.getItem("sesionIniciada") == null){
    document.addEventListener("DOMContentLoaded", () => {
        localStorage.setItem("sesionIniciada", false);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("sesionIniciada") == "true"){
        rellenarEspacios(localStorage.getItem("usuarioActual"));
    }
});