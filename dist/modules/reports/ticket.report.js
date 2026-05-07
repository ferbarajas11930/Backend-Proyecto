"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTicketReport = void 0;
const getTicketReport = (options) => {
    const { ticket } = options;
    return {
        pageSize: { width: 226, height: 'auto' },
        pageMargins: [10, 10, 10, 10],
        content: [
            {
                text: 'TICKET DE PIZZERIA',
                bold: true,
                alignment: 'center',
                fontSize: 12,
            },
            {
                text: `#${ticket.numeroTicket}`,
                alignment: 'center',
                fontSize: 10,
                margin: [0, 2, 0, 6],
            },
            {
                text: new Date(ticket.fechaHora).toLocaleString('es-MX'),
                fontSize: 8,
                margin: [0, 0, 0, 6],
            },
            {
                canvas: [
                    { type: 'line', x1: 0, y1: 0, x2: 206, y2: 0, lineWidth: 0.5 },
                ],
            },
            {
                text: `Subtotal:   $${ticket.subtotal.toFixed(2)}`,
                fontSize: 9,
                margin: [0, 4, 0, 0],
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
                margin: [0, 4, 0, 4],
            },
            {
                text: `TOTAL: $${ticket.total.toFixed(2)}`,
                bold: true,
                fontSize: 11,
                alignment: 'center',
            },
        ],
    };
};
exports.getTicketReport = getTicketReport;
//# sourceMappingURL=ticket.report.js.map