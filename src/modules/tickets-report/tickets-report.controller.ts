import { Controller, Get, HttpStatus, Param, ParseUUIDPipe, Post, Res } from '@nestjs/common';
import { Response } from 'express';
import { TicketsReportService } from './tickets-report.service';
import { ApiTags, ApiResponse } from '@nestjs/swagger';

@ApiTags('tickets-report')
@Controller('tickets-report')
export class TicketsReportController {
  constructor(private readonly ticketsReportService: TicketsReportService) { }

  @Get('/helloworld')
  @ApiResponse({ status: HttpStatus.OK, description: 'Ticket Report Generated' })
  async getHelloWorldReport(@Res() response: Response) {
    const pdfDoc = await this.ticketsReportService.helloweorld();
    response.setHeader('Content-Type', 'application/pdf');
    pdfDoc.info.Title = 'Hello World Report';
    pdfDoc.pipe(response);
    pdfDoc.end();
  }

  @Get(':ticketID')
  @ApiResponse({ status: HttpStatus.OK, description: 'Ticket Report Generated' })
  async getTicketReport(
    @Res() response: Response,
    @Param('ticketID', ParseUUIDPipe) ticketID: string,
  ) {
    const pdfDoc = await this.ticketsReportService.ticketReport(ticketID);
    response.setHeader('Content-Type', 'application/pdf');
    pdfDoc.info.Title = `Ticket Report ${ticketID}`;
    pdfDoc.pipe(response);
    pdfDoc.end();
  }
}
