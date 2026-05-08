import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { PaginationDto } from 'src/common';
export declare class TicketsController {
    private readonly ticketsService;
    constructor(ticketsService: TicketsService);
    create(createTicketDto: CreateTicketDto): Promise<{
        id: string;
        numeroTicket: number;
        fechaHora: Date;
        cliente: string;
        formaPago: import("@prisma/client").$Enums.FormaPago;
        subtotal: number;
        iva: number;
        total: number;
        descuento: number;
        tarifaEnvio: number;
        createdAt: Date;
        updatedAt: Date;
    } | import("@nestjs/common").HttpException>;
    findAll(paginationDto: PaginationDto): Promise<{
        data: ({
            pedido: never;
            caja: never;
        } & {
            id: string;
            numeroTicket: number;
            fechaHora: Date;
            cliente: string;
            formaPago: import("@prisma/client").$Enums.FormaPago;
            subtotal: number;
            iva: number;
            total: number;
            descuento: number;
            tarifaEnvio: number;
            createdAt: Date;
            updatedAt: Date;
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
        numeroTicket: number;
        fechaHora: Date;
        cliente: string;
        formaPago: import("@prisma/client").$Enums.FormaPago;
        subtotal: number;
        iva: number;
        total: number;
        descuento: number;
        tarifaEnvio: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, updateTicketDto: UpdateTicketDto): Promise<{
        id: string;
        numeroTicket: number;
        fechaHora: Date;
        cliente: string;
        formaPago: import("@prisma/client").$Enums.FormaPago;
        subtotal: number;
        iva: number;
        total: number;
        descuento: number;
        tarifaEnvio: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<{
        id: string;
        numeroTicket: number;
        fechaHora: Date;
        cliente: string;
        formaPago: import("@prisma/client").$Enums.FormaPago;
        subtotal: number;
        iva: number;
        total: number;
        descuento: number;
        tarifaEnvio: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
