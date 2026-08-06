const identificacion = document.getElementById("identificacion");
const nombreCompleto = document.getElementById("nombre-completo");
const correoElectronico = document.getElementById("correo");
const numeroTelefono = document.getElementById("telefono");
const fecha = document.getElementById("fecha-registro");

const formulario = document.getElementById("formRegistro");

const btnRegistrarUsuario = document.getElementById("guardar-egresado");

const inputsRequeridos = document.querySelectorAll("input[required]");

const btnPerfil = document.getElementById("btnPerfil");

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
        // Recuperar los usuarios si existen (para agregar el nuevo usuario a la lista)
        let usuarios = JSON.parse(localStorage.getItem("usuarios"));
        if (usuarios === null) { // Crear la lista de usuarios si no existen
            usuarios = [];
        }

        // Crear el nuevo usuario
        const nuevoUsuario = {
            identificacion: identificacion.value,
            nombre: nombreCompleto.value,
            correo: correoElectronico.value,
            telefono: numeroTelefono.value,
            fecha: fecha.value,
            contrasenna: ""
        };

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
            console.log("Identificacion: " + usuarios[i].identificacion);
            console.log("Nombre: " + usuarios[i].nombre);
            console.log("Correo: " + usuarios[i].correo);
            console.log("Teléfono: " + usuarios[i].telefono);
            console.log("Fecha de Registro: " + usuarios[i].fecha);
            console.log("-------------------------");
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
btnRegistrarUsuario.addEventListener("click", crearCuenta);

if (localStorage.getItem("sesionIniciada") == null){
    document.addEventListener("DOMContentLoaded", () => {
        localStorage.setItem("sesionIniciada", false);
    });
}