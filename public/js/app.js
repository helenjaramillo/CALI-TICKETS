
const eventos = [
    {
        nombre: "Don Omar",
        precio: 250000,
        fecha: "2027 - Fecha por confirmar",
        imagen: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=700"
    },
    {
        nombre: "Karol G",
        precio: 300000,
        fecha: "2027 - Fecha por confirmar",
        imagen: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=700"
    },
    {
        nombre: "Feid",
        precio: 250000,
        fecha: "2027 - Fecha por confirmar",
        imagen: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=700"
    },
    {
        nombre: "Carlos Vives",
        precio: 220000,
        fecha: "2027 - Fecha por confirmar",
        imagen: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=700"
    },
    {
        nombre: "Andrés Cepeda",
        precio: 180000,
        fecha: "2027 - Fecha por confirmar",
        imagen: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=700"
    }
];

/* MOSTRAR PANTALLA DE LOGIN */

function mostrarLogin() {
    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("login").classList.remove("hidden");
}

/* INICIAR SESIÓN */

async function login() {
    const usuario = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value;
    const mensaje = document.getElementById("mensajeError");

    mensaje.textContent = "";

    if (!usuario || !password) {
        mensaje.textContent = "Completa el usuario y la contraseña.";
        return;
    }

    try {
        const respuesta = await fetch("/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ usuario, password })
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            mensaje.textContent = resultado.mensaje || "Credenciales incorrectas.";
            return;
        }

        document.getElementById("login").classList.add("hidden");
        document.getElementById("panel").classList.remove("hidden");

        cargarEventos();
        mostrarEventos();

    } catch (error) {
        console.error("Error de conexión:", error);
        mensaje.textContent =
            "No se pudo conectar con el servidor. Comprueba que esté iniciado.";
    }
}

/* CARGAR EVENTOS */

function cargarEventos() {
    const contenedor = document.getElementById("carousel");

    if (!contenedor) {
        console.error("No se encontró el contenedor de eventos.");
        return;
    }

    contenedor.innerHTML = "";

    eventos.forEach((evento) => {
        const tarjeta = document.createElement("article");
        tarjeta.className = "event-card";

        const imagen = document.createElement("img");
        imagen.src = evento.imagen;
        imagen.alt = "Concierto de " + evento.nombre;
        imagen.loading = "lazy";

        const informacion = document.createElement("div");
        informacion.className = "event-info";

        const titulo = document.createElement("h3");
        titulo.textContent = evento.nombre;

        const fecha = document.createElement("p");
        fecha.textContent = evento.fecha;

        const precio = document.createElement("p");
        precio.className = "event-price";
        precio.textContent = "Desde " + formatearPrecio(evento.precio);

        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "btn-primary";
        boton.textContent = "Comprar boleta";

        boton.addEventListener("click", () => {
            document.getElementById("evento").value = evento.nombre;
            mostrarCompra();
        });

        informacion.append(titulo, fecha, precio, boton);
        tarjeta.append(imagen, informacion);
        contenedor.appendChild(tarjeta);
    });
}

/* FORMATO DE PRECIOS */

function formatearPrecio(valor) {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    }).format(valor);
}

/* PESTAÑA EVENTOS */

function mostrarEventos() {
    document.getElementById("eventos").classList.remove("hidden");
    document.getElementById("compra").classList.add("hidden");

    document.getElementById("btnEventos").classList.add("active");
    document.getElementById("btnCompra").classList.remove("active");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

/* PESTAÑA COMPRA */

function mostrarCompra() {
    document.getElementById("eventos").classList.add("hidden");
    document.getElementById("compra").classList.remove("hidden");

    document.getElementById("btnCompra").classList.add("active");
    document.getElementById("btnEventos").classList.remove("active");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

/* CERRAR SESIÓN */

function cerrarSesion() {
    document.getElementById("panel").classList.add("hidden");
    document.getElementById("login").classList.remove("hidden");

    document.getElementById("usuario").value = "";
    document.getElementById("password").value = "";
    document.getElementById("mensajeError").textContent = "";

    mostrarEventos();
}

/* CONECTAR FORMULARIO DE LOGIN */

document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formularioLogin");

    if (formulario) {
        formulario.addEventListener("submit", (evento) => {
            evento.preventDefault();
            login();
        });
    }
});



