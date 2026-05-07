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
        descuento: number;
        tarifaEnvio: number;
        numeroTicket: number;
        fechaHora: Date;
        cliente: string;
        formaPago: import("@prisma/client").$Enums.FormaPago;
        subtotal: number;
        iva: number;
        total: number;
    }>;
    findAll(paginationDto: PaginationDto): Promise<{
        data: ({
            pedido: never;
            caja: never;
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            descuento: number;
            tarifaEnvio: number;
            numeroTicket: number;
            fechaHora: Date;
            cliente: string;
            formaPago: import("@prisma/client").$Enums.FormaPago;
            subtotal: number;
            iva: number;
            total: number;
        })[];
        meta: {
            total: number;
            pagina: number;
            registros: number;
            totalPaginas: number;
        };
    }>;
    findOne(id: string): Promise<{
        pedido: never;
        caja: never;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        descuento: number;
        tarifaEnvio: number;
        numeroTicket: number;
        fechaHora: Date;
        cliente: string;
        formaPago: import("@prisma/client").$Enums.FormaPago;
        subtotal: number;
        iva: number;
        total: number;
    }>;
    update(id: string, updateTicketDto: UpdateTicketDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        descuento: number;
        tarifaEnvio: number;
        numeroTicket: number;
        fechaHora: Date;
        cliente: string;
        formaPago: import("@prisma/client").$Enums.FormaPago;
        subtotal: number;
        iva: number;
        total: number;
    }>;
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        descuento: number;
        tarifaEnvio: number;
        numeroTicket: number;
        fechaHora: Date;
        cliente: string;
        formaPago: import("@prisma/client").$Enums.FormaPago;
        subtotal: number;
        iva: number;
        total: number;
    }>;
}
