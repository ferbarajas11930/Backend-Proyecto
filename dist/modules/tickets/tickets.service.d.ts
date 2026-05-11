import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { PrismaService } from 'src/database/prisma.service';
import { PaginationDto, PrismaExceptionHandlerService } from 'src/common';
export declare class TicketsService {
    private readonly prisma;
    private readonly prismaExceptionHandler;
    constructor(prisma: PrismaService, prismaExceptionHandler: PrismaExceptionHandlerService);
    create(createTicketDto: CreateTicketDto): Promise<import("@nestjs/common").HttpException | {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        formaPago: import("@prisma/client").$Enums.FormaPago;
        numeroTicket: number;
        fechaHora: Date;
        cliente: string;
        subtotal: number;
        iva: number;
        total: number;
        descuento: number;
        tarifaEnvio: number;
    }>;
    findAll(paginationDto: PaginationDto): Promise<{
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            formaPago: import("@prisma/client").$Enums.FormaPago;
            numeroTicket: number;
            fechaHora: Date;
            cliente: string;
            subtotal: number;
            iva: number;
            total: number;
            descuento: number;
            tarifaEnvio: number;
        }[];
        meta: {
            total: number;
            pagina: number;
            registros: number;
            totalPaginas: number;
        };
    }>;
    findOne(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        formaPago: import("@prisma/client").$Enums.FormaPago;
        numeroTicket: number;
        fechaHora: Date;
        cliente: string;
        subtotal: number;
        iva: number;
        total: number;
        descuento: number;
        tarifaEnvio: number;
    }>;
    update(id: string, updateTicketDto: UpdateTicketDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        formaPago: import("@prisma/client").$Enums.FormaPago;
        numeroTicket: number;
        fechaHora: Date;
        cliente: string;
        subtotal: number;
        iva: number;
        total: number;
        descuento: number;
        tarifaEnvio: number;
    }>;
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        formaPago: import("@prisma/client").$Enums.FormaPago;
        numeroTicket: number;
        fechaHora: Date;
        cliente: string;
        subtotal: number;
        iva: number;
        total: number;
        descuento: number;
        tarifaEnvio: number;
    }>;
}
