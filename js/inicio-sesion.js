const contrasennia = document.getElementById("contrasenna");
const correo = document.getElementById("correo");

const btnIniciarSesion = document.getElementById("btn-ingresar");

function iniciarSesion(){
    // Verificar las credencias con la BD o recuperar los datos de LS

    // Recuperar los usuarios 
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Buscar un usuario con ese correo
    let existe = false;

    for(let i = 0; i < usuarios.length; i++) {
        print(usuarios[i].correo)
        if (usuarios[i].correo === correo.value) {
            existe = true;
            Swal.fire({
                title: "Bienvenido (a)",
                text: usuarios[i].nombre,
                icon: "success",
                confirmButtonText: "Aceptar"
            });
            break; // Ya lo encontró, no necesita seguir buscando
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

btnIniciarSesion.addEventListener("click", iniciarSesion);