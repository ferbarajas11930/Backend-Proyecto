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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateDetallePedidoDto = void 0;
class CreateDetallePedidoDto {
}
exports.CreateDetallePedidoDto = CreateDetallePedidoDto;
__decorate([
    IsUUID(),
    IsString(),
    __metadata("design:type", String)
], CreateDetallePedidoDto.prototype, "productoId", void 0);
__decorate([
    IsInt(),
    Min(1, { message: 'La cantidad debe ser mayor o igual a 1' }),
    __metadata("design:type", Number)
], CreateDetallePedidoDto.prototype, "cantidad", void 0);
__decorate([
    IsArray(),
    IsString({ each: true }),
    IsOptional(),
    __metadata("design:type", Array)
], CreateDetallePedidoDto.prototype, "extras", void 0);
__decorate([
    IsNumber(),
    Min(0, { message: 'El precio unitario debe ser mayor a 0' }),
    __metadata("design:type", typeof (_a = typeof float !== "undefined" && float) === "function" ? _a : Object)
], CreateDetallePedidoDto.prototype, "precioUnitario", void 0);
__decorate([
    IsUUID(),
    IsString(),
    __metadata("design:type", String)
], CreateDetallePedidoDto.prototype, "sucursalId", void 0);
__decorate([
    IsUUID(),
    IsString(),
    IsOptional(),
    __metadata("design:type", String)
], CreateDetallePedidoDto.prototype, "productoId", void 0);
__decorate([
    IsUUID(),
    IsString(),
    IsOptional(),
    __metadata("design:type", String)
], CreateDetallePedidoDto.prototype, "pedidosId", void 0);
//# sourceMappingURL=create-detalle-pedido.dto.js.map