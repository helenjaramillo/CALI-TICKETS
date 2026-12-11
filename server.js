
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3001;

app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.join(__dirname, "public")));

const USUARIO = "Operario";
const PASSWORD = "Caliventas";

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

const comprasRegistradas = Object.create(null);

// Página principal y prueba de conexión.
app.get("/api/health", (req, res) => {
    res.json({
        funcionando: true,
        mensaje: "Servidor CALI TICKETS conectado."
    });
});

// Inicio de sesión.
app.post("/api/login", (req, res) => {
    const { usuario, password } = req.body || {};

    if (usuario !== USUARIO || password !== PASSWORD) {
        return res.status(401).json({
            exitoso: false,
            mensaje: "Usuario o contraseña incorrectos."
        });
    }

    res.json({
        exitoso: true,
        mensaje: "Inicio de sesión exitoso."
    });
});

// Registro de compras.
app.post("/api/compras", (req, res) => {
    const {
        nombre,
        apellido,
        cedula,
        evento,
        cantidad,
        metodo
    } = req.body || {};

    if (
        typeof nombre !== "string" ||
        typeof apellido !== "string" ||
        typeof cedula !== "string" ||
        typeof evento !== "string" ||
        typeof metodo !== "string"
    ) {
        return res.status(400).json({
            exitoso: false,
            mensaje: "Los datos enviados no son válidos."
        });
    }

    const nombreLimpio = nombre.trim();
    const apellidoLimpio = apellido.trim();
    const cedulaLimpia = cedula.trim();

    const patronNombre = /^[\p{L}\s'-]+$/u;

    if (
        !nombreLimpio ||
        !apellidoLimpio ||
        !patronNombre.test(nombreLimpio) ||
        !patronNombre.test(apellidoLimpio)
    ) {
        return res.status(400).json({
            exitoso: false,
            mensaje: "Ingrese un nombre y apellido válidos."
        });
    }

    if (!/^\d{5,15}$/.test(cedulaLimpia)) {
        return res.status(400).json({
            exitoso: false,
            mensaje: "La cédula debe tener entre 5 y 15 números."
        });
    }

    if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 3) {
        return res.status(400).json({
            exitoso: false,
            mensaje: "Solo puede comprar entre 1 y 3 boletas."
        });
    }

    if (!Object.prototype.hasOwnProperty.call(preciosEventos, evento)) {
        return res.status(400).json({
            exitoso: false,
            mensaje: "El evento seleccionado no es válido."
        });
    }

    if (!metodosPermitidos.includes(metodo)) {
        return res.status(400).json({
            exitoso: false,
            mensaje: "Seleccione un método de pago válido."
        });
    }

    const totalAnterior = comprasRegistradas[cedulaLimpia] || 0;

    if (totalAnterior + cantidad > 3) {
        return res.status(400).json({
            exitoso: false,
            mensaje: "Esta cédula ya alcanzó el límite de 3 boletas."
        });
    }

    const precio = preciosEventos[evento];
    const total = precio * cantidad;

    const compra = {
        numero: "CT-" + Date.now(),
        nombre: nombreLimpio,
        apellido: apellidoLimpio,
        cedula: cedulaLimpia,
        evento,
        cantidad,
        metodo,
        precio,
        total,
        fecha: new Date().toLocaleString("es-CO", {
            timeZone: "America/Bogota"
        })
    };

    comprasRegistradas[cedulaLimpia] = totalAnterior + cantidad;

    res.status(201).json({
        exitoso: true,
        mensaje: "Compra registrada exitosamente.",
        compra
    });
});

// Ruta inexistente.
app.use((req, res) => {
    res.status(404).json({
        exitoso: false,
        mensaje: "La ruta solicitada no existe."
    });
});

if (require.main === module) {
    const servidor = app.listen(PORT, "0.0.0.0", () => {
        console.log("==================================");
        console.log("          CALI TICKETS");
        console.log("==================================");
        console.log(`Servidor: http://localhost:${PORT}`);
        console.log(`Conexión: http://localhost:${PORT}/api/health`);
        console.log("==================================");
    });

    servidor.on("error", (error) => {
        console.error("No se pudo iniciar el servidor:", error.message);
    });
}

module.exports = app;
