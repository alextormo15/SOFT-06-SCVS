const btnPerfil = document.getElementById("btnPerfil");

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

if (localStorage.getItem("sesionIniciada") == null){
    document.addEventListener("DOMContentLoaded", () => {
        localStorage.setItem("sesionIniciada", false);
    });
}