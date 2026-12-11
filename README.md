# 🎟️ CALI TICKETS

GitHub: https://github.com/helenjaramillo/CALI-TICKETS

### Sistema web de gestión y venta de boletería para conciertos

CALI TICKETS es una aplicación web desarrollada como proyecto académico para gestionar la venta de entradas a eventos musicales. Permite al operario iniciar sesión, consultar conciertos, registrar compras y generar comprobantes en formato PDF.

---

## 📌 Descripción del proyecto

El sistema busca facilitar el proceso de venta de boletería mediante una interfaz intuitiva y organizada.

La plataforma permite gestionar el proceso de compra, validar los datos del comprador y controlar la cantidad máxima de boletas permitidas por cédula.

---

## 🚀 Tecnologías utilizadas

- **HTML5:** estructura de la aplicación.
- **CSS3:** diseño y estilos visuales.
- **JavaScript:** lógica e interacción.
- **Node.js:** entorno de ejecución.
- **Express:** gestión del servidor web.
- **Jest:** ejecución de pruebas automatizadas.
- **jsPDF:** generación de comprobantes en PDF.
- **Git y GitHub:** control de versiones y alojamiento del proyecto.

---

## ✨ Funcionalidades principales

### 1. Inicio de sesión

- Acceso mediante usuario y contraseña.
- Validación de credenciales.
- Mensajes de error cuando los datos son incorrectos.
- Acceso al panel principal cuando las credenciales son correctas.

### 2. Consulta de eventos

- Visualización de conciertos disponibles en la plataforma.
- Presentación de imágenes e información de los artistas.
- Consulta de precios de los eventos.
- Selección del concierto para realizar una compra.

### 3. Compra de boletas

- Registro de los datos del comprador.
- Selección del evento.
- Selección de la cantidad de boletas.
- Validación del límite máximo de tres boletas por cédula.
- Selección del método de pago.

### 4. Comprobante de compra

- Generación de un número de compra.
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
├── docs/
│   └── REQUERIMIENTOS.md
│
├── public/
│   ├── css/
│   │   └── styles.css
│   ├── images/
│   │   ├── carlosvives.jpg
│   │   ├── cepeda.jpg
│   │   ├── donomar.jpg
│   │   ├── karolg.jpg
│   │   └── logo.png
│   ├── js/
│   │   ├── app.js
│   │   ├── compra.js
│   │   └── pdf.js
│   └── index.html
│
├── src/
│   └── auth.js
│
├── tests/
│   ├── auth.test.js
│   ├── compra.test.js
│   └── login.test.js
│
├── .gitignore
├── README.md
├── package.json
├── package-lock.json
└── server.js
```

---

## ⚙️ Instalación y ejecución

### Requisitos previos

- Node.js instalado.
- npm instalado.
- Un navegador web actualizado.

### Paso 1. Clonar el repositorio

```bash
git clone https://github.com/helenjaramillo/CALI-TICKETS.git
```

### Paso 2. Ingresar a la carpeta del proyecto

```bash
cd CALI-TICKETS
```

### Paso 3. Instalar las dependencias

```bash
npm install
```

### Paso 4. Iniciar el servidor

```bash
npm start
```

### Paso 5. Abrir la aplicación

Ingresar desde el navegador a la siguiente dirección:

```text
http://localhost:3001
```

---

## 🧪 Pruebas automatizadas

El proyecto utiliza Jest para verificar el funcionamiento de los módulos principales.

Para ejecutar las pruebas automatizadas, utilizar el siguiente comando:

```bash
npm test
```

### Pruebas contempladas

- Validación del inicio de sesión.
- Aceptación de credenciales correctas.
- Rechazo de credenciales incorrectas.
- Validación de cantidades de boletas.
- Rechazo de cantidades superiores al límite permitido.

---

## 📋 Reglas del negocio

1. El sistema requiere autenticación para acceder al panel principal.
2. El comprador debe proporcionar sus datos personales.
3. Cada cédula puede registrar un máximo de tres boletas.
4. La cantidad de boletas debe ser un número entero entre uno y tres.
5. El comprador debe seleccionar un evento disponible.
6. El comprador debe seleccionar un método de pago permitido.
7. Cada compra genera un comprobante identificable.
8. Los valores de compra se calculan de acuerdo con el evento y la cantidad de boletas seleccionadas.

---

## 📑 Requerimientos del sistema

Los requerimientos funcionales, no funcionales, de dominio e interfaz se encuentran documentados en:

`docs/REQUERIMIENTOS.md`

---

## ⚠️ Consideraciones

Este proyecto tiene fines académicos y demostrativos.

Los métodos de pago no procesan transacciones bancarias reales. Los eventos, precios y disponibilidad corresponden a información de demostración.

---

## 👩‍💻 Proyecto académico

**Nombre del proyecto:** CALI TICKETS

**Versión:** 1.0.0

**Área:** Ingeniería de Sistemas

**Tecnologías principales:** HTML5, CSS3, JavaScript, Node.js y Express.

**Repositorio en GitHub:**

https://github.com/helenjaramillo/CALI-TICKETS
