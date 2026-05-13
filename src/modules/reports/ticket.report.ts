
import type { TDocumentDefinitions, Margins } from 'pdfmake/interfaces';
import { Tickets} from '@prisma/client';

interface TicketReportOptions {
  ticket: Tickets;
  //nombreSucursal: pedido.sucursales.nombre
sucursal: {
    nombre: string;
  };
}

// Llamas a tu función pasándole el nombre que viene en la relación

export const getTicketReport = (
  options: TicketReportOptions,
): TDocumentDefinitions => {
  const { ticket,sucursal } = options;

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
        text: `#${ticket.numeroTicket}`,
        alignment: 'center' as const,
        fontSize: 10,
        margin: [0, 2, 0, 6] as Margins,
      },
      {
        text: new Date(ticket.fechaHora).toLocaleString('es-MX'),
        fontSize: 8,
        margin: [0, 0, 0, 6] as Margins,
      },
      {
        canvas: [
          { type: 'line', x1: 0, y1: 0, x2: 206, y2: 0, lineWidth: 0.5 },
        ],
      },
      {
        text: `Subtotal:   $${ticket.subtotal.toFixed(2)}`,
        fontSize: 9,
        margin: [0, 4, 0, 0] as Margins,
      },
      { text: `IVA:        $${ticket.iva.toFixed(2)}`, fontSize: 9 },
      ...(ticket.descuento > 0
        ? [{ text: `Descuento: -$${ticket.descuento.toFixed(2)}`, fontSize: 9 }]
        : []),
      ...(ticket.tarifaEnvio > 0
        ? [
            {
              text: `Envío:      $${ticket.tarifaEnvio.toFixed(2)}`,
              fontSize: 9,
            },
          ]
        : []),
      {
        canvas: [
          { type: 'line', x1: 0, y1: 0, x2: 206, y2: 0, lineWidth: 0.5 },
        ],
        margin: [0, 4, 0, 4] as Margins,
      },
      {
        text: `TOTAL: $${ticket.total.toFixed(2)}`,
        bold: true,
        fontSize: 11,
        alignment: 'center' as const,
      },
    ],
  };
};
