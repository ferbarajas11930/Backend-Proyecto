import type { TDocumentDefinitions } from 'pdfmake/interfaces';
import { Tickets } from '@prisma/client';
interface TicketReportOptions {
    ticket: Tickets;
}
export declare const getTicketReport: (options: TicketReportOptions) => TDocumentDefinitions;
export {};
