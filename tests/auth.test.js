const app = require("../server");

let servidor;
let direccion;

beforeAll(async () => {
    servidor = app.listen(0, "127.0.0.1");
    await new Promise((resolve) => servidor.once("listening", resolve));
    direccion = `http://127.0.0.1:${servidor.address().port}`;
});

afterAll(async () => {
    if (servidor) {
        await new Promise((resolve) => servidor.close(resolve));
    }
});

describe("Pruebas automáticas del Login - CALI TICKETS", () => {
    test("Permite ingresar con Operario y Caliventas", async () => {
        const respuesta = await fetch(`${direccion}/api/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ usuario: "Operario", password: "Caliventas" })
        });
        const datos = await respuesta.json();
        expect(respuesta.status).toBe(200);
        expect(datos.exitoso).toBe(true);
    });

    test("Rechaza una contraseña incorrecta", async () => {
        const respuesta = await fetch(`${direccion}/api/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ usuario: "Operario", password: "incorrecta" })
        });
        expect(respuesta.status).toBe(401);
    });

    test("Rechaza un usuario incorrecto", async () => {
        const respuesta = await fetch(`${direccion}/api/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ usuario: "OtroUsuario", password: "Caliventas" })
        });
        expect(respuesta.status).toBe(401);
    });

    test("Rechaza los campos vacíos", async () => {
        const respuesta = await fetch(`${direccion}/api/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({})
        });
        expect(respuesta.status).toBe(401);
    });
});
