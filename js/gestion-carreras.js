const btnPerfil = document.getElementById("btnPerfil");
const carrerasContainer = document.getElementById("carreras-container");
const btnAgregarCarrera = document.getElementById("agregar-carrera-btn"); 
const templateCarrera = document.getElementById("templateCarrera");

let inputNombre = "";
let contadorCarreras = 0;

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

function actualizarIndices(bloque, nuevoIndice) {
    bloque.dataset.index = nuevoIndice;

    // Actualizar id de inputs y atributos aria-describedby
    const inputs = bloque.querySelectorAll("input");
    inputs.forEach((input) => {
        const baseId = input.id.replace(/\d+$/, ""); // elimina el número final
        input.id = baseId + nuevoIndice;

        const ayudaId = input.getAttribute("aria-describedby");
        if (ayudaId) {
            const nuevaAyudaId = ayudaId.replace(/\d+$/, nuevoIndice);
            input.setAttribute("aria-describedby", nuevaAyudaId);
        }
    });

    // Actualizar for de los labels
    const labels = bloque.querySelectorAll("label");
    labels.forEach((label) => {
        const forAttr = label.getAttribute("for");
        if (forAttr) {
            const baseFor = forAttr.replace(/\d+$/, "");
            label.setAttribute("for", baseFor + nuevoIndice);
        }
    });

    // Actualizar id de los spans de ayuda
    const ayudas = bloque.querySelectorAll(".texto-oculto");
    ayudas.forEach((ayuda) => {
        const idAyuda = ayuda.id;
        if (idAyuda) {
            const baseIdAyuda = idAyuda.replace(/\d+$/, "");
            ayuda.id = baseIdAyuda + nuevoIndice;
        }
    });
}

function crearBloqueCarrera() {
    const clon = templateCarrera.content.cloneNode(true);
    const bloque = clon.firstElementChild;

    const nuevoIndice = contadorCarreras++;
    actualizarIndices(bloque, nuevoIndice);

    //Agregar nombre de carrera introducido
    const textoNombre = bloque.querySelector(".nombreCarrera");
    textoNombre.innerText = inputNombre;

    // Agregar evento al botón eliminar
    const btnEliminar = bloque.querySelector(".botonEliminar");
    btnEliminar.addEventListener("click", function (e) {
        e.preventDefault();
        bloque.remove();
    });

    // Agregar evento al botón editar
    const btnEditar = bloque.querySelector(".botonEditar");
    btnEditar.addEventListener("click", function (e) {
        Swal.fire({
            title: 'Cuál es el nombre de la carrera a agregar?',
            input: 'text',
            showCancelButton: true,
            inputValidator: (value) => {
                if (!value) {
                    return 'Tienes que escribir el nombre de la carrera!';
                }
            }
        }).then((result) => {
            if (result.isConfirmed) {
                textoNombre.innerText = result.value;
            }
        });
    });

    return bloque;
}

btnPerfil.addEventListener("click", perfil);
btnAgregarCarrera.addEventListener("click", function (e) {
    e.preventDefault();

    Swal.fire({
        title: 'Cuál es el nombre de la carrera a agregar?',
        input: 'text',
        showCancelButton: true,
        inputValidator: (value) => {
            if (!value) {
                return 'Tienes que escribir el nombre de la carrera!';
            }
        }
    }).then((result) => {
        if (result.isConfirmed) {
            inputNombre = result.value;
            const bloque = crearBloqueCarrera();
            carrerasContainer.appendChild(bloque);
        }
    });
});

if (localStorage.getItem("sesionIniciada") == null){
    document.addEventListener("DOMContentLoaded", () => {
        localStorage.setItem("sesionIniciada", false);
    });
}