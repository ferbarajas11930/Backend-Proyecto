"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventarioService = void 0;
const common_1 = require("@nestjs/common");
const common_2 = require("../../common");
const prisma_service_1 = require("../../database/prisma.service");
let InventarioService = class InventarioService {
    constructor(prisma, prismaExceptionHandlerService) {
        this.prisma = prisma;
        this.prismaExceptionHandlerService = prismaExceptionHandlerService;
    }
    async create(createInventarioDto) {
        try {
            const inventario = await this.prisma.inventario.create({
                data: createInventarioDto,
            });
            return inventario;
        }
        catch (error) {
            return this.prismaExceptionHandlerService.handleDBException(error);
        }
    }
    async findAll() {
        const totalPaginas = await this.prisma.inventario.count({
            where: { disponible: true }
        });
        const paginaActual = 1;
        const porPagina = 10;
        return {
            data: await this.prisma.inventario.findMany({
                skip: (paginaActual - 1) * porPagina,
                take: porPagina,
                where: { disponible: true },
                orderBy: { nombreCategoria: 'asc' }
            }),
            meta: { totalPaginas, paginaActual, porPagina }
        };
    }
    async findOne(id) {
        const inventario = await this.prisma.inventario.findUnique({
            where: { id },
        });
        if (!inventario) {
            throw {
                statusCode: common_1.HttpStatus.NOT_FOUND,
                message: `El inventario con el ID: ${id} no encontrado o no disponible`,
            };
        }
        return inventario;
    }
    async update(id, updateInventarioDto) {
        try {
            return await this.prisma.inventario.update({
                where: { id },
                data: updateInventarioDto,
            });
        }
        catch (error) {
            return this.prismaExceptionHandlerService.handleDBException(error);
        }
    }
    async remove(id) {
        try {
            await this.findOne(id);
            return this.prisma.marca.update({
                where: { id },
                data: { disponible: false }
            });
        }
        catch (error) {
            return this.prismaExceptionHandlerService.handleDBException(error);
        }
    }
};
exports.InventarioService = InventarioService;
exports.InventarioService = InventarioService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        common_2.PrismaExceptionHandlerService])
], InventarioService);
//# sourceMappingURL=inventario.service.js.map