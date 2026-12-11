
const preciosEventos = {
    "Don Omar": 250000,
    "Karol G": 300000,
    "Feid": 250000,
    "Carlos Vives": 220000,
    "Andrés Cepeda": 180000
};

const metodosPermitidos = [
    "Tarjeta débito",
    "Tarjeta crédito",
    "Punto de venta físico"
];

// Validar cantidad de boletas.
function validarBoletas(cantidad) {
    return Number.isInteger(Number(cantidad)) &&
        Number(cantidad) >= 1 &&
        Number(cantidad) <= 3;
}

// Formatear precios en pesos colombianos.
function formatearPrecio(valor) {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    }).format(valor);
}

// Mostrar mensajes.
function mostrarError(mensaje) {
    const resumen = document.getElementById("resumen");
    resumen.classList.remove("hidden");
    resumen.textContent = mensaje;
}

// Habilitar método de pago cuando los datos estén completos.
function verificarDatosCompra() {
    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const cedula = document.getElementById("cedula").value.trim();
    const evento = document.getElementById("evento").value;
    const cantidad = Number(document.getElementById("cantidad").value);

    const metodoPago = document.getElementById("metodoPago");
    const patronNombre = /^[\p{L}\s'-]+$/u;

    const datosValidos =
        patronNombre.test(nombre) &&
        patronNombre.test(apellido) &&
        /^\d{5,15}$/.test(cedula) &&
        Object.prototype.hasOwnProperty.call(preciosEventos, evento) &&
        validarBoletas(cantidad);

    metodoPago.disabled = !datosValidos;

    if (!datosValidos) {
        metodoPago.value = "";
    }
}

// Registrar compra.
async function realizarCompra() {
    const formulario = document.getElementById("formularioCompra");
    const boton = formulario.querySelector('button[type="submit"]');

    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const cedula = document.getElementById("cedula").value.trim();
    const evento = document.getElementById("evento").value;
    const cantidad = Number(document.getElementById("cantidad").value);
    const metodo = document.getElementById("metodoPago").value;

    const patronNombre = /^[\p{L}\s'-]+$/u;

    if (!nombre || !apellido || !cedula || !evento || !metodo) {
        mostrarError("Por favor, completa todos los campos.");
        return;
    }

    if (!patronNombre.test(nombre) || !patronNombre.test(apellido)) {
        mostrarError("Escribe un nombre y apellido válidos.");
        return;
    }

    if (!/^\d{5,15}$/.test(cedula)) {
        mostrarError("La cédula debe contener entre 5 y 15 números.");
        return;
    }

    if (!validarBoletas(cantidad)) {
        mostrarError("Solo puedes comprar entre 1 y 3 boletas.");
        return;
    }

    if (!Object.prototype.hasOwnProperty.call(preciosEventos, evento)) {
        mostrarError("Selecciona un evento válido.");
        return;
    }

    if (!metodosPermitidos.includes(metodo)) {
        mostrarError("Selecciona un método de pago válido.");
        return;
    }

    boton.disabled = true;
    boton.textContent = "Procesando compra...";

    try {
        const respuesta = await fetch("/api/compras", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nombre,
                apellido,
                cedula,
                evento,
                cantidad,
                metodo
            })
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            mostrarError(resultado.mensaje || "No se pudo registrar la compra.");
            return;
        }

        window.ultimaCompra = resultado.compra;

        mostrarComprobante(resultado.compra);

        formulario.reset();
        verificarDatosCompra();

    } catch (error) {
        console.error("Error al registrar la compra:", error);
        mostrarError("No se pudo conectar con el servidor. Intenta nuevamente.");
    } finally {
        boton.disabled = false;
        boton.textContent = "Finalizar compra";
    }
}

// Mostrar comprobante de compra.
function mostrarComprobante(compra) {
    const resumen = document.getElementById("resumen");

    resumen.classList.remove("hidden");
    resumen.innerHTML = "";

    const titulo = document.createElement("h3");
    titulo.textContent = "¡Compra realizada exitosamente!";

    const datos = [
        `Número de compra: ${compra.numero}`,
        `Comprador: ${compra.nombre} ${compra.apellido}`,
        `Cédula: ${compra.cedula}`,
        `Evento: ${compra.evento}`,
        `Cantidad de boletas: ${compra.cantidad}`,
        `Método de pago: ${compra.metodo}`,
        `Total: ${formatearPrecio(compra.total)}`,
        `Fecha: ${compra.fecha}`
    ];

    resumen.appendChild(titulo);

    datos.forEach((dato) => {
        const parrafo = document.createElement("p");
        parrafo.textContent = dato;
        resumen.appendChild(parrafo);
    });

    const botonPDF = document.createElement("button");
    botonPDF.type = "button";
    botonPDF.textContent = "Descargar comprobante PDF";

    botonPDF.addEventListener("click", () => {
        if (typeof descargarPDF === "function") {
            descargarPDF(
                compra.numero,
                compra.nombre,
                compra.apellido,
                compra.cedula,
                compra.evento,
                compra.cantidad,
                compra.metodo,
                compra.total
            );
        } else {
            mostrarError("No se encontró la función para generar el PDF.");
        }
    });

    resumen.appendChild(botonPDF);
}

// Conectar los campos y el formulario.
if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", () => {
        const formulario = document.getElementById("formularioCompra");

        const campos = [
            "nombre",
            "apellido",
            "cedula",
            "evento",
            "cantidad"
        ];

        campos.forEach((id) => {
            const campo = document.getElementById(id);

            if (campo) {
                campo.addEventListener("input", verificarDatosCompra);
                campo.addEventListener("change", verificarDatosCompra);
            }
        });

        if (formulario) {
            formulario.addEventListener("submit", (evento) => {
                evento.preventDefault();
                realizarCompra();
            });
        }

        verificarDatosCompra();
    });
}

// Exportar función para las pruebas automáticas de Jest.
if (typeof module !== "undefined" && module.exports) {
    module.exports = validarBoletas;
    module.exports.formatearPrecio = formatearPrecio;
}

