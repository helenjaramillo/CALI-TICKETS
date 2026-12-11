
const validarLogin = require("../src/auth");

describe("Pruebas de inicio de sesión - CALI TICKETS", () => {

    test("Permite ingresar con credenciales correctas", () => {
        expect(
            validarLogin("Operario", "Caliventas")
        ).toBe(true);
    });

    test("Rechaza un usuario incorrecto", () => {
        expect(
            validarLogin("Admin", "Caliventas")
        ).toBe(false);
    });

    test("Rechaza una contraseña incorrecta", () => {
        expect(
            validarLogin("Operario", "12345")
        ).toBe(false);
    });

    test("Rechaza usuario y contraseña vacíos", () => {
        expect(
            validarLogin("", "")
        ).toBe(false);
    });

    test("Rechaza valores que no sean texto", () => {
        expect(
            validarLogin(null, 12345)
        ).toBe(false);
    });

});
