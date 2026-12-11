
function descargarPDF(
    numeroCompra,
    nombre,
    apellido,
    cedula,
    evento,
    cantidad,
    metodo,
    total
) {
    // Verificar que la biblioteca jsPDF esté disponible.
    if (!window.jspdf || !window.jspdf.jsPDF) {
        alert("No se pudo cargar la biblioteca PDF. Verifica tu conexión.");
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Configuración general.
    doc.setProperties({
        title: `Comprobante ${numeroCompra}`,
        subject: "Comprobante de compra de boletas",
        author: "CALI TICKETS",
        creator: "CALI TICKETS"
    });

    // Encabezado.
    doc.setFillColor(25, 15, 40);
    doc.rect(0, 0, 210, 45, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(25);
    doc.text("CALI TICKETS", 105, 20, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text("TU ENTRADA A LOS MEJORES CONCIERTOS", 105, 30, {
        align: "center"
    });

    // Título.
    doc.setTextColor(121, 0, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(17);
    doc.text("COMPROBANTE DE COMPRA", 20, 62);

    doc.setDrawColor(121, 0, 255);
    doc.setLineWidth(0.8);
    doc.line(20, 68, 190, 68);

    // Información de la compra.
    doc.setTextColor(40, 40, 40);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    const datos = [
        ["Número de compra", numeroCompra],
        ["Comprador", `${nombre} ${apellido}`],
        ["Cédula", cedula],
        ["Evento", evento],
        ["Cantidad de boletas", String(cantidad)],
        ["Método de pago", metodo]
    ];

    let posicionY = 85;

    datos.forEach(([etiqueta, valor]) => {
        doc.setFont("helvetica", "bold");
        doc.text(`${etiqueta}:`, 20, posicionY);

        doc.setFont("helvetica", "normal");
        doc.text(String(valor), 75, posicionY);

        posicionY += 15;
    });

    // Total.
    doc.setFillColor(245, 238, 255);
    doc.roundedRect(20, 172, 170, 25, 3, 3, "F");

    doc.setTextColor(80, 0, 150);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);

    const valorTotal = new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    }).format(Number(total));

    doc.text(`TOTAL: ${valorTotal}`, 105, 188, {
        align: "center"
    });

    // Pie de página.
    doc.setTextColor(100, 100, 100);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);

    doc.text(
        "Documento generado para fines academicos.",
        105,
        225,
        { align: "center" }
    );

    doc.text(
        "Gracias por elegir CALI TICKETS.",
        105,
        232,
        { align: "center" }
    );

    // Descargar PDF.
    doc.save(`Comprobante_${numeroCompra}.pdf`);
}
