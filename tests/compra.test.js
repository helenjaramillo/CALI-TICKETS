
const validarBoletas = require("../public/js/compra");

describe("Pruebas del módulo de compras - CALI TICKETS", () => {

    test("Permite comprar 1 boleta", () => {
        expect(validarBoletas(1)).toBe(true);
    });

    test("Permite comprar 2 boletas", () => {
        expect(validarBoletas(2)).toBe(true);
    });

    test("Permite comprar 3 boletas", () => {
        expect(validarBoletas(3)).toBe(true);
    });

    test("Rechaza comprar más de 3 boletas", () => {
        expect(validarBoletas(4)).toBe(false);
    });

    test("Rechaza una cantidad de 0 boletas", () => {
        expect(validarBoletas(0)).toBe(false);
    });

    test("Rechaza cantidades negativas", () => {
        expect(validarBoletas(-1)).toBe(false);
    });

    test("Rechaza cantidades decimales", () => {
        expect(validarBoletas(2.5)).toBe(false);
    });

});
