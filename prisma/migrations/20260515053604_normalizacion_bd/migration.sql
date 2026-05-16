/*
  Warnings:

  - You are about to drop the column `extras` on the `DetallePedido` table. All the data in the column will be lost.
  - You are about to drop the column `inventarioId` on the `DetallePedido` table. All the data in the column will be lost.
  - You are about to drop the column `sucursalId` on the `DetallePedido` table. All the data in the column will be lost.
  - You are about to drop the column `termino` on the `DetallePedido` table. All the data in the column will be lost.
  - You are about to drop the column `numeroMesa` on the `Pedidos` table. All the data in the column will be lost.
  - You are about to drop the column `ticketsId` on the `Pedidos` table. All the data in the column will be lost.
  - You are about to drop the column `cliente` on the `Tickets` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[pedidoId]` on the table `Tickets` will be added. If there are existing duplicate values, this will fail.
  - Made the column `productoId` on table `DetallePedido` required. This step will fail if there are existing NULL values in that column.
  - Made the column `pedidosId` on table `DetallePedido` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `sucursalId` to the `Inventario` table without a default value. This is not possible if the table is not empty.
  - Added the required column `cp` to the `Sucursales` table without a default value. This is not possible if the table is not empty.
  - Added the required column `estado` to the `Sucursales` table without a default value. This is not possible if the table is not empty.
  - Added the required column `horario` to the `Sucursales` table without a default value. This is not possible if the table is not empty.
  - Added the required column `municipio` to the `Sucursales` table without a default value. This is not possible if the table is not empty.
  - Added the required column `telefono` to the `Sucursales` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pedidoId` to the `Tickets` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "DetallePedido" DROP CONSTRAINT "DetallePedido_inventarioId_fkey";

-- DropForeignKey
ALTER TABLE "DetallePedido" DROP CONSTRAINT "DetallePedido_pedidosId_fkey";

-- DropForeignKey
ALTER TABLE "DetallePedido" DROP CONSTRAINT "DetallePedido_productoId_fkey";

-- DropForeignKey
ALTER TABLE "DetallePedido" DROP CONSTRAINT "DetallePedido_sucursalId_fkey";

-- DropForeignKey
ALTER TABLE "Pedidos" DROP CONSTRAINT "Pedidos_ticketsId_fkey";

-- AlterTable
ALTER TABLE "Categoria" ADD COLUMN     "disponible" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "DetallePedido" DROP COLUMN "extras",
DROP COLUMN "inventarioId",
DROP COLUMN "sucursalId",
DROP COLUMN "termino",
ALTER COLUMN "productoId" SET NOT NULL,
ALTER COLUMN "pedidosId" SET NOT NULL;

-- AlterTable
ALTER TABLE "Inventario" ADD COLUMN     "sucursalId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Marca" ADD COLUMN     "disponible" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "Pedidos" DROP COLUMN "numeroMesa",
DROP COLUMN "ticketsId";

-- AlterTable
ALTER TABLE "Producto" ADD COLUMN     "disponible" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "Sucursales" ADD COLUMN     "cp" TEXT NOT NULL,
ADD COLUMN     "disponible" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "estado" TEXT NOT NULL,
ADD COLUMN     "horario" TEXT NOT NULL,
ADD COLUMN     "municipio" TEXT NOT NULL,
ADD COLUMN     "telefono" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Tickets" DROP COLUMN "cliente",
ADD COLUMN     "pedidoId" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "InfoBodega" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "telefono" TEXT NOT NULL,
    "dueno" TEXT NOT NULL,
    "correo" TEXT NOT NULL,
    "logo" TEXT NOT NULL,
    "disponible" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InfoBodega_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Empleados" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "apellido" TEXT NOT NULL,
    "puesto" TEXT NOT NULL,
    "fechaNacimiento" TIMESTAMP(3) NOT NULL,
    "domicilio" TEXT NOT NULL,
    "telefono" TEXT NOT NULL,
    "correo" TEXT NOT NULL,
    "numEmergencia" TEXT NOT NULL,
    "discapacidad" BOOLEAN NOT NULL DEFAULT false,
    "genero" TEXT NOT NULL,
    "sucursalId" TEXT NOT NULL,
    "disponible" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Empleados_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Cajas" (
    "id" TEXT NOT NULL,
    "numeroCaja" SERIAL NOT NULL,
    "ticketId" TEXT NOT NULL,
    "formaPago" "FormaPago" NOT NULL,
    "fechaPago" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Cajas_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Empleados_correo_key" ON "Empleados"("correo");

-- CreateIndex
CREATE UNIQUE INDEX "Cajas_numeroCaja_key" ON "Cajas"("numeroCaja");

-- CreateIndex
CREATE UNIQUE INDEX "Cajas_ticketId_key" ON "Cajas"("ticketId");

-- CreateIndex
CREATE UNIQUE INDEX "Tickets_pedidoId_key" ON "Tickets"("pedidoId");

-- AddForeignKey
ALTER TABLE "Empleados" ADD CONSTRAINT "Empleados_sucursalId_fkey" FOREIGN KEY ("sucursalId") REFERENCES "Sucursales"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Inventario" ADD CONSTRAINT "Inventario_sucursalId_fkey" FOREIGN KEY ("sucursalId") REFERENCES "Sucursales"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DetallePedido" ADD CONSTRAINT "DetallePedido_productoId_fkey" FOREIGN KEY ("productoId") REFERENCES "Producto"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DetallePedido" ADD CONSTRAINT "DetallePedido_pedidosId_fkey" FOREIGN KEY ("pedidosId") REFERENCES "Pedidos"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Tickets" ADD CONSTRAINT "Tickets_pedidoId_fkey" FOREIGN KEY ("pedidoId") REFERENCES "Pedidos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Cajas" ADD CONSTRAINT "Cajas_ticketId_fkey" FOREIGN KEY ("ticketId") REFERENCES "Tickets"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
