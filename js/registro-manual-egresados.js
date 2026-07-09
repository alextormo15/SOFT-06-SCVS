const identificacion = document.getElementById("identificacion");
const nombre = document.getElementById("nombre-completo");
const contrasenna = document.getElementById("contrasenna");
const confirmar = document.getElementById("confirmar");
const correo = document.getElementById("correo");
const telefono = document.getElementById("telefono");
const fecha = document.getElementById("fecha-registro");

const btnRegistrarUsuario = document.getElementById("guardar-egresado");
const btnMostrarContrasenna = document.getElementById("btnMostrarContrasenna");
const btnMostrarConfirmacion = document.getElementById("btnMostrarConfirmacion");
const iconoContrasenna = document.getElementById("iconoContrasenna");
const iconoConfirmacion = document.getElementById("iconoConfirmacion");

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

function crearCuenta(){
    // ToDo: Validar los datos

    // Enviar a la base de datos (BD los datos del usuario o guardar en LS)
    const usuario = {
        identificacion: identificacion.value,
        nombre: nombre.value,
        contrasenna: contrasenna.value,
        correo: correo.value,
        telefono: telefono.value,
        fecha: fecha.value
    }; // Crear el objeto con la información a guardar 

    localStorage.setItem("usuario", JSON.stringify(usuario));

    // Mostrar dato guardado en LS 
    const usuarioGuardadoLS = JSON.parse(localStorage.getItem("usuario"));

    if (usuario) {
        console.log(usuarioGuardadoLS.nombre);
        console.log(usuarioGuardadoLS.correo);
    }

}

btnMostrarContrasenna.addEventListener("click", mostrarContrasenna);
btnMostrarConfirmacion.addEventListener("click", mostrarConfirmacion);
btnRegistrarUsuario.addEventListener("click", crearCuenta);