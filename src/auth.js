function validarLogin(usuario, password) {
    if (typeof usuario !== "string" || typeof password !== "string") {
        return false;
    }

    return usuario === "Operario" && password === "Caliventas";
}

module.exports = validarLogin;
