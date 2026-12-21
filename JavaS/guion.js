// MENÚ HAMBURGUESA ANIMADO //

const menuToggle = document.getElementById("menu-toggle");
const nav = document.querySelector("nav");

if (menuToggle && nav) {

    menuToggle.addEventListener("change", function () {

        if (menuToggle.checked) {
            nav.classList.add("menu-abierto");
        } else {
            nav.classList.remove("menu-abierto");
        }

    });

}


// ANIMACIONES AL HACER SCROLL //

const elementos = document.querySelectorAll(
    "main h1, main h2, main p, main img, main article"
);

if ("IntersectionObserver" in window) {

    elementos.forEach(function (elemento) {
        elemento.classList.add("aparecer-scroll");
    });

    const observador = new IntersectionObserver(function (entradas) {

        entradas.forEach(function (entrada) {

            if (entrada.isIntersecting) {
                entrada.target.classList.add("visible");
                observador.unobserve(entrada.target);
            }

        });

    }, {
        threshold: 0.15
    });

    elementos.forEach(function (elemento) {
        observador.observe(elemento);
    });

} 


// BOTÓN VOLVER ARRIBA //

const botonArriba = document.createElement("button");

botonArriba.innerHTML = "↑";
botonArriba.classList.add("volver-arriba");
botonArriba.setAttribute("aria-label", "Volver arriba");

document.body.appendChild(botonArriba);

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        botonArriba.classList.add("visible");
    } else {
        botonArriba.classList.remove("visible");
    }

});

botonArriba.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// DETECTAR PÁGINA HOME //

const esHome =
    window.location.pathname.endsWith("/index.html") ||
    window.location.pathname.endsWith("/") ||
    window.location.pathname === "";



// FUNCIONES EXCLUSIVAS DE HOME //

if (esHome) {

    // MENSAJE DE BIENVENIDA //

    const bienvenida = document.createElement("div");

    bienvenida.classList.add("bienvenida");

    bienvenida.innerHTML = `
        <div class="bienvenida-contenido">
            <h2>¡Bienvenida!</h2>

            <p>
                Bienvenida a la temporada social de Londres.
                Descubrí los secretos, romances y acontecimientos
                de la alta sociedad.
            </p>

            <button id="cerrar-bienvenida">
                Ingresar
            </button>
        </div>
    `;

    document.body.appendChild(bienvenida);

    document.getElementById("cerrar-bienvenida").addEventListener("click", function () {
        bienvenida.remove();
    });


    // MENSAJE DE LADY WHISTLEDOWN //
 
    setTimeout(function () {

        const mensajeLady = document.createElement("div");

        mensajeLady.classList.add("mensaje-lady");

        mensajeLady.innerHTML = `
            <p><strong>Lady Whistledown informa:</strong></p>

            <p>
                Querido y gentil lector, siempre hay secretos
                esperando ser descubiertos...
            </p>

            <button id="cerrar-lady">Cerrar</button>
        `;

        document.body.appendChild(mensajeLady);

        document.getElementById("cerrar-lady").addEventListener("click", function () {
            mensajeLady.remove();
        });

    }, 5000);


    // FECHA Y HORA //

    const reloj = document.createElement("div");

    reloj.classList.add("reloj-bridgerton");

    const header = document.querySelector("header");

    if (header) {
        header.after(reloj);
    }

    function actualizarReloj() {

        const ahora = new Date();

        const fecha = ahora.toLocaleDateString("es-AR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        const hora = ahora.toLocaleTimeString("es-AR", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });

        reloj.textContent = fecha + " | " + hora;

    }

    actualizarReloj();

    setInterval(actualizarReloj, 1000);

}
