# CALI TICKETS - Requerimientos del sistema

## 1. Requerimientos funcionales

| Código | Descripción |
|---|---|
| RF-01 | El sistema permitirá iniciar sesión con el usuario Operario y la contraseña Caliventas. |
| RF-02 | El sistema mostrará la ventana principal después de validar correctamente las credenciales. |
| RF-03 | El sistema permitirá visualizar los conciertos disponibles. |
| RF-04 | El sistema permitirá registrar el primer nombre y primer apellido del comprador. |
| RF-05 | El sistema permitirá seleccionar un concierto y la cantidad de boletas. |
| RF-06 | El sistema permitirá seleccionar tarjeta débito, tarjeta crédito o punto de venta físico como método de pago. |
| RF-07 | El sistema mostrará la información de la compra registrada. |
| RF-08 | El sistema permitirá descargar un comprobante de compra en PDF. |
| RF-09 | El sistema permitirá cerrar sesión y regresar al login. |

## 2. Requerimientos no funcionales

| Código | Descripción |
|---|---|
| RNF-01 | La interfaz deberá ser clara y fácil de utilizar. |
| RNF-02 | El sistema deberá separar HTML, CSS, JavaScript, servidor Node.js y pruebas. |
| RNF-03 | El sistema deberá validar los datos antes de registrar una compra. |
| RNF-04 | El sistema deberá mostrar mensajes comprensibles cuando ocurra un error. |
| RNF-05 | La interfaz deberá adaptarse a pantallas de diferentes tamaños. |

## 3. Requerimientos de dominio

| Código | Descripción |
|---|---|
| RD-01 | Cada número de cédula podrá comprar máximo tres boletas acumuladas. |
| RD-02 | Los métodos de pago permitidos serán tarjeta débito, tarjeta crédito y punto de venta físico. |
| RD-03 | El precio de la compra dependerá del concierto seleccionado y la cantidad de boletas. |
| RD-04 | Solo se podrán registrar compras de eventos disponibles en el sistema. |

## 4. Requerimientos de interfaz

| Código | Descripción |
|---|---|
| RI-01 | La primera ventana mostrará el formulario de inicio de sesión. |
| RI-02 | La ventana principal tendrá tres pestañas: Eventos, Compra y Cerrar sesión. |
| RI-03 | La pestaña Eventos mostrará un carrusel con mínimo tres conciertos. |
| RI-04 | La pestaña Compra mostrará el formulario de registro de compra. |
| RI-05 | El formulario permitirá seleccionar el método de pago. |
| RI-06 | La información de la compra se mostrará en un área de resumen o comprobante. |
| RI-07 | La opción Cerrar sesión regresará al usuario a la ventana de login. |
