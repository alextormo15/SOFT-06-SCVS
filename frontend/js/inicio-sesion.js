const contrasennia = document.getElementById("contrasenna");
const correo = document.getElementById("correo");

const btnIniciarSesion = document.getElementById("btn-ingresar");
const btnPerfil = document.getElementById("btnPerfil");

function iniciarSesion(){
    // Verificar las credencias con la BD o recuperar los datos de LS

    // Recuperar los usuarios 
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Buscar un usuario con ese correo
    let existe = false;

    for(let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].correo === correo.value) {
            existe = true;

            if (usuarios[i].contrasenna != ""){
                if (usuarios[i].contrasenna === contrasennia.value){
                    Swal.fire({
                        title: "Bienvenido (a)",
                        text: usuarios[i].nombre,
                        icon: "success",
                        confirmButtonText: "Aceptar"
                    });
                    localStorage.setItem("sesionIniciada", true);

                    break;
                } 
                else{
                    Swal.fire({
                        title: "Error al iniciar sesión",
                        text: "La contraseña ingresada no es correcta.",
                        icon: "warning",
                        confirmButtonText: "Aceptar"
                    });
                    break;
                }
            }
            else{
                Swal.fire({
                    title: "Cuenta incompleta!",
                    text: "Se encontró una cuenta con el mismo correo, sin embargo no posee una contraseña. Por favor completa tu registro para poder ingresar.",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonText: "Aceptar",
                    cancelButtonText: "Cancelar"
                }).then((result) => {
                    if (result.isConfirmed){
                        localStorage.setItem("sesionIniciada", true);
                        localStorage.setItem("usuarioActual", correo.value);
                        window.location.href = "perfil-egresado.html";
                    }
                });
                break;
            }
        }
    }

    if (existe === false) {
        Swal.fire({
            title: "Error al iniciar sesión",
            text: "El usuario no existe, por favor dirígete a la sección de perfil y completa el registro.",
            icon: "warning",
            confirmButtonText: "Aceptar"
        });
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
btnIniciarSesion.addEventListener("click", iniciarSesion);

if (localStorage.getItem("sesionIniciada") == null){
    document.addEventListener("DOMContentLoaded", () => {
        localStorage.setItem("sesionIniciada", false);
    });
}