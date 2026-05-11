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
exports.CategoriaService = void 0;
const common_1 = require("@nestjs/common");
const common_2 = require("../../common");
const prisma_service_1 = require("../../database/prisma.service");
let CategoriaService = class CategoriaService {
    constructor(prisma, prismaExceptionHandler) {
        this.prisma = prisma;
        this.prismaExceptionHandler = prismaExceptionHandler;
    }
    async create(createCajaDto) {
        try {
            return await this.prisma.cajas.create({
                data: createCajaDto,
                include: { ticket: true },
            });
        }
        catch (error) {
            return this.prismaExceptionHandler.handleDBException(error);
        }
    }
    async findAll() {
        const totalPaginas = await this.prisma.categoria.count({
            where: { disponible: true }
        });
        const paginaActual = 1;
        const porPagina = 10;
        return {
            data: await this.prisma.categoria.findMany({
                skip: (paginaActual - 1) * porPagina,
                take: porPagina,
                where: { disponible: true },
                orderBy: { nombre: 'asc' }
            }),
            meta: { totalPaginas, paginaActual, porPagina }
        };
    }
    async findOne(id) {
        const categoria = await this.prisma.categoria.findFirst({
            where: { id, disponible: true }
        });
        if (!categoria) {
            throw {
                statusCode: common_1.HttpStatus.NOT_FOUND,
                message: `Categoría con el ID ${id} no encontrada o no está disponible`
            };
        }
        return categoria;
    }
    async update(id, updateCategoriaDto) {
        try {
            return await this.prisma.categoria.update({
                where: { id },
                data: updateCategoriaDto,
            });
        }
        catch (error) {
            return this.prismaExceptionHandler.handleDBException(error);
        }
    }
    async remove(id) {
        try {
            await this.findOne(id);
            return await this.prisma.categoria.update({
                where: { id },
                data: { disponible: false }
            });
        }
        catch (error) {
            this.prismaExceptionHandler.handleDBException(error);
            throw error;
        }
    }
};
exports.CategoriaService = CategoriaService;
exports.CategoriaService = CategoriaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        common_2.PrismaExceptionHandlerService])
], CategoriaService);
//# sourceMappingURL=categoria.service.js.map