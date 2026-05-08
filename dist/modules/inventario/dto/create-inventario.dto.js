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
exports.CreateInventarioDto = void 0;
class CreateInventarioDto {
}
exports.CreateInventarioDto = CreateInventarioDto;
__decorate([
    IsUUID(),
    IsString(),
    __metadata("design:type", String)
], CreateInventarioDto.prototype, "productoId", void 0);
__decorate([
    IsUUID(),
    IsString(),
    __metadata("design:type", String)
], CreateInventarioDto.prototype, "sucursalId", void 0);
__decorate([
    IsNumber(),
    Min(0, { message: 'El stock no puede ser 0' }),
    __metadata("design:type", Number)
], CreateInventarioDto.prototype, "stock", void 0);
__decorate([
    IsNumber(),
    Min(0, { message: 'El precio no puede ser 0' }),
    __metadata("design:type", Number)
], CreateInventarioDto.prototype, "precio", void 0);
//# sourceMappingURL=create-inventario.dto.js.map