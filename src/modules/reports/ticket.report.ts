import type { TDocumentDefinitions, Margins } from 'pdfmake/interfaces';

// Definimos una interfaz genérica pero clara para recibir la data anidada
interface TicketReportOptions {
  ticket: any; 
}

export const getTicketReport = (
  options: TicketReportOptions,
): TDocumentDefinitions => {
  const { ticket } = options;
  const pedido = ticket.pedido;
  const sucursal = pedido.sucursal;
  const cliente = pedido.cliente;
  const detalles = pedido.detalles;

  return {
    pageSize: { width: 226, height: 'auto' },
    pageMargins: [10, 10, 10, 10] as Margins,
    content: [
      {
        text: `${sucursal.nombre}`,
        bold: true,
        alignment: 'center' as const,
        fontSize: 14,
      },
      {
        text: `${sucursal.direccion}\nTel: ${sucursal.telefono}`,
        alignment: 'center' as const,
        fontSize: 8,
        margin: [0, 2, 0, 4] as Margins,
      },
      {
        text: `# Ticket: ${ticket.numeroTicket}`,
        alignment: 'center' as const,
        fontSize: 10,
        bold: true,
      },
      {
        text: `Fecha: ${new Date(ticket.fechaHora).toLocaleString('es-MX')}`,
        fontSize: 8,
        alignment: 'center' as const,
        margin: [0, 0, 0, 6] as Margins,
      },
      {
        canvas: [{ type: 'line', x1: 0, y1: 0, x2: 206, y2: 0, lineWidth: 0.5 }],
        margin: [0, 0, 0, 4] as Margins,
      },
      {
        text: `Cliente: ${cliente.nombre}`,
        fontSize: 9,
        margin: [0, 2, 0, 2] as Margins,
      },
      {
        canvas: [{ type: 'line', x1: 0, y1: 0, x2: 206, y2: 0, lineWidth: 0.5 }],
        margin: [0, 4, 0, 4] as Margins,
      },
      // ================== TABLA DE PRODUCTOS ================== //
      {
        layout: 'noBorders', // Quitamos el borde para estilo ticket
        margin: [0, 5, 0, 5] as Margins,
        table: {
          widths: ['15%', '55%', '30%'],
          body: [
            // Fila de encabezados
            [
              { text: 'CANT', bold: true, fontSize: 8, alignment: 'center' as const },
              { text: 'PRODUCTO', bold: true, fontSize: 8 },
              { text: 'IMPORTE', bold: true, fontSize: 8, alignment: 'right' as const },
            ],
            // Filas dinámicas generadas a partir de los detalles del pedido
            ...detalles.map((detalle: any) => [
              {
                text: detalle.cantidad.toString(),
                alignment: 'center' as const,
                fontSize: 8,
              },
              { 
                text: detalle.producto.nombre, // Sacamos el nombre directamente del producto
                fontSize: 8 
              },
              {
                // Multiplicamos cantidad por precio unitario en ese momento
                text: `$${(detalle.cantidad * detalle.precioUnitario).toFixed(2)}`,
                fontSize: 8,
                alignment: 'right' as const,
              },
            ]),
          ],
        },
      },
      // ======================================================== //
      {
        canvas: [{ type: 'line', x1: 0, y1: 0, x2: 206, y2: 0, lineWidth: 0.5 }],
        margin: [0, 4, 0, 4] as Margins,
      },
      {
        text: `Subtotal:   $${ticket.subtotal.toFixed(2)}`,
        fontSize: 9,
        alignment: 'right' as const,
      },
      { 
        text: `IVA (16%):  $${ticket.iva.toFixed(2)}`, 
        fontSize: 9,
        alignment: 'right' as const, 
      },
      ...(ticket.descuento > 0
        ? [{ text: `Descuento: -$${ticket.descuento.toFixed(2)}`, fontSize: 9, alignment: 'right' as const }]
        : []),
      ...(ticket.tarifaEnvio > 0
        ? [{ text: `Envío:      $${ticket.tarifaEnvio.toFixed(2)}`, fontSize: 9, alignment: 'right' as const }]
        : []),
      {
        canvas: [{ type: 'line', x1: 0, y1: 0, x2: 206, y2: 0, lineWidth: 0.5 }],
        margin: [0, 4, 0, 4] as Margins,
      },
      {
        text: `TOTAL: $${ticket.total.toFixed(2)}`,
        bold: true,
        fontSize: 12,
        alignment: 'right' as const,
      },
      {
        text: `Forma de Pago: ${ticket.formaPago}`,
        fontSize: 8,
        italics: true,
        alignment: 'center' as const,
        margin: [0, 10, 0, 0] as Margins,
      },
      {
        text: '¡Gracias por su compra!',
        fontSize: 9,
        bold: true,
        alignment: 'center' as const,
        margin: [0, 5, 0, 0] as Margins,
      }
    ],
  };
};