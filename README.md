
# 🎟️ CALI TICKETS

### Sistema web de gestión y venta de boletería para conciertos

CALI TICKETS es una aplicación web desarrollada como proyecto académico para gestionar la venta de entradas a eventos musicales. Permite al operario iniciar sesión, consultar conciertos, registrar compras y generar comprobantes en formato PDF.

---

## 📌 Descripción del proyecto

El sistema busca facilitar el proceso de venta de boletería mediante una interfaz intuitiva y organizada.

La plataforma permite administrar el proceso de compra, validar los datos del comprador y controlar la cantidad máxima de boletas permitidas por cédula.

---

## 🚀 Tecnologías utilizadas

- HTML5: estructura de la aplicación.
- CSS3: diseño y estilos visuales.
- JavaScript: lógica e interacción.
- Node.js: entorno de ejecución.
- Express: gestión del servidor web.
- Jest: pruebas automatizadas.
- jsPDF: generación de comprobantes PDF.
- Git y GitHub: control de versiones.

---

## ✨ Funcionalidades principales

### 1. Inicio de sesión
- Acceso mediante usuario y contraseña.
- Validación de credenciales.
- Mensajes de error cuando los datos son incorrectos.

### 2. Consulta de eventos
- Visualización de conciertos disponibles en la plataforma.
- Información de artistas, precios y eventos.
- Selección del concierto para realizar una compra.

### 3. Compra de boletas
- Registro de los datos del comprador.
- Selección del evento.
- Selección de la cantidad de boletas.
- Validación de máximo tres boletas por cédula.
- Selección del método de pago.

### 4. Comprobante de compra
- Generación de número de compra.
- Visualización del resumen de la transacción.
- Descarga del comprobante en formato PDF.

### 5. Cierre de sesión
- Salida del panel principal.
- Regreso a la pantalla de inicio de sesión.

---

## 🔐 Credenciales de acceso de demostración

| Campo | Información |
|---|---|
| Usuario | Operario |
| Contraseña | Caliventas |

Estas credenciales corresponden al entorno académico de demostración.

---

## 🛠️ Estructura del proyecto

```text
CALI-TICKETS/
│
├── public/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── app.js
│   │   ├── compra.js
│   │   └── pdf.js
│   └── images/
│
├── src/
│   └── auth.js
│
├── test/
│   ├── login.test.js
│   └── compra.test.js
│
├── server.js
├── package.json
└── README.md
```

---

## ⚙️ Instalación y ejecución

### Requisitos previos

- Node.js instalado.
- npm instalado.
- Visual Studio Code (recomendado).

### Paso 1. Instalar dependencias

```bash
npm install
```

### Paso 2. Iniciar el servidor

```bash
npm start
```

### Paso 3. Abrir la aplicación

Abrir en el navegador la dirección:

```text
http://localhost:3000
```

---

## 🧪 Pruebas automatizadas

El proyecto utiliza Jest para verificar el funcionamiento de sus módulos.

Ejecutar las pruebas:

```bash
npm test
```

### Pruebas contempladas

- Validación de inicio de sesión.
- Rechazo de credenciales incorrectas.
- Validación de cantidades de boletas.
- Rechazo de cantidades superiores al límite permitido.

---

## 📋 Reglas del negocio

1. El sistema requiere autenticación para acceder al panel principal.
2. El comprador debe proporcionar sus datos personales.
3. Cada cédula puede registrar un máximo de tres boletas.
4. La cantidad de boletas debe ser un número entero entre uno y tres.
5. El comprador debe seleccionar un evento.
6. El comprador debe seleccionar un método de pago.
7. Cada compra genera un comprobante identificable.

---

## ⚠️ Consideraciones

Este proyecto tiene fines académicos y demostrativos.

Los métodos de pago no procesan transacciones bancarias reales. Los eventos, precios y disponibilidad son datos de demostración.

---

## 👩‍💻 Proyecto académico

**Nombre:** CALI TICKETS

**Versión:** 1.0.0

**Área:** Ingeniería de Sistemas

**Tecnologías principales:** JavaScript, Node.js y Express.
