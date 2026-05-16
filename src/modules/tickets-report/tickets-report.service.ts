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

  async ticketReport(ticketID: string) {
    try {
      const ticket = await this.prisma.tickets.findUnique({
        where: { id: ticketID },
        include: {
          pedido: {
            include: {
              sucursal: true,
              cliente: true, 
              detalles: {
                include: {
                   producto: true,
                },
              },
            },
          },
        },
      });

      if (!ticket) {
        throw new NotFoundException(`Ticket con ID ${ticketID} no encontrado`);
      }

      // Le pasamos toda la "super entidad" al reporte
      const docDefinition = getTicketReport({ ticket });

      const doc = this.printerService.creatPdf(docDefinition);
      return doc;
    } catch (error) {
      this.prismaExceptionHandler.handleDBException(error);
      throw error;
    }
  }
}
