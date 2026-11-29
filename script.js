function irAPantalla2() {

    document.getElementById("pantalla1").classList.remove("activa");

    document.getElementById("pantalla2").classList.add("activa");

    setTimeout(() => {

        document.getElementById("pantalla2").classList.remove("activa");

        document.getElementById("pantalla3").classList.add("activa");

    }, 3000);
}


function abrirRegalo() {

    const caja = document.getElementById("caja");
    const boton = document.getElementById("botonRegalo");
    const gif = document.querySelector(".gif-lateral");
    const sorpresa = document.getElementById("sorpresa");
    const contenidoRegalo = document.getElementById("contenidoRegalo");

    caja.classList.add("abierta");

    const destello = document.getElementById("destello");
    destello.classList.add("activar");

    boton.style.display = "none";
    gif.style.display = "none";

    setTimeout(() => {
        contenidoRegalo.style.display = "none";

        crearConfeti();
        crearGlobos();

        sorpresa.classList.add("mostrar");

    }, 900);

}
function crearConfeti() {

    const contenedor = document.getElementById("confeti");

    contenedor.innerHTML = "";

    const colores = [
        "#ff8fab",
        "#ffd166",
        "#bde0fe",
        "#cdb4db",
        "#ffffff"
    ];

    for (let i = 0; i < 100; i++) {

        const pieza = document.createElement("div");

        pieza.classList.add("confeti");

        pieza.style.left = Math.random() * 100 + "%";

        pieza.style.background =
            colores[Math.floor(Math.random() * colores.length)];

        pieza.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        pieza.style.animationDelay =
            Math.random() * 1.5 + "s";

        contenedor.appendChild(pieza);
    }
}


function crearGlobos() {

    const contenedor = document.getElementById("globos");

    contenedor.innerHTML = "";

    const colores = [
        "#ff8fab",
        "#ffb4a2",
        "#bde0fe",
        "#cdb4db",
        "#ffd166",
        "#a8dadc"
    ];

    for (let i = 0; i < 15; i++) {

        const globo = document.createElement("div");

        globo.classList.add("globo");

        globo.style.left = Math.random() * 100 + "%";

        globo.style.background =
            colores[Math.floor(Math.random() * colores.length)];

        const tamaño = 45 + Math.random() * 25;

        globo.style.width = tamaño + "px";
        globo.style.height = (tamaño * 1.25) + "px";

        globo.style.animationDuration =
            (7 + Math.random() * 5) + "s";

        globo.style.animationDelay =
            Math.random() * 5 + "s";

        contenedor.appendChild(globo);
    }

}