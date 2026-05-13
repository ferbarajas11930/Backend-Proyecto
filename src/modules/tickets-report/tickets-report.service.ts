import { Injectable, NotFoundException } from '@nestjs/common';
import { PrinterService } from '../printer/printer.service';
import { PrismaService } from 'src/database/prisma.service';
import { PrismaExceptionHandlerService } from 'src/common';
import { getTicketReport } from '../reports/ticket.report';
import { getHelloWorldReport } from '../reports/hellow-world.report';

@Injectable()
export class TicketsReportService {
  constructor(
    private readonly printerService: PrinterService,
    private readonly prisma: PrismaService,
    private readonly prismaExceptionHandler: PrismaExceptionHandlerService,
  ) {}

  async helloweorld() {
    try {
      const docDefinition = getHelloWorldReport({ name: 'Jacob' });

      const doc = this.printerService.creatPdf(docDefinition);
      return doc;
    } catch (error) {
      this.prismaExceptionHandler.handleDBException(error);
      throw error;
    }
  }
// modules/tickets-report/tickets-report.service.ts

async ticketReport(ticketID: string) {
  try {
    const ticket = await this.prisma.tickets.findUnique({
      where: { id: ticketID },
      include: {
        pedido: {
          include: {
            sucursal: true, // Esto es lo que permite acceder a .pedido.sucursal
          },
        },
      },
    });

    if (!ticket) {
      throw new NotFoundException(`Ticket con ID ${ticketID} no encontrado`);
    }

    // Usamos una aserción de tipo (as any) o un tipo extendido si el error persiste
    const docDefinition = getTicketReport({ 
      ticket: ticket as any, 
      sucursal: (ticket as any).pedido.sucursal 
    });

    const doc = this.printerService.creatPdf(docDefinition);
    return doc;
  } catch (error) {
    this.prismaExceptionHandler.handleDBException(error);
    throw error;
  }
}
}
