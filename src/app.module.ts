import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { ConfigModule } from '@nestjs/config';
import configuration from './config/configuration';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { CommonModule } from './common/common.module';
import { PrismaModule } from './database/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ProveedorModule } from './modules/proveedor/proveedor.module';
import { InventarioModule } from './modules/inventario/inventario.module';
import { ProductoModule } from './modules/producto/producto.module';
import { CategoriaModule } from './modules/categoria/categoria.module';
import { MarcaModule } from './modules/marca/marca.module';
import { DetallePedidoModule } from './modules/detalle-pedido/detalle-pedido.module';
import { TicketsModule } from './modules/tickets/tickets.module';
import { TicketsReportModule } from './modules/tickets-report/tickets-report.module';
import { PrinterModule } from './modules/printer/printer.module';
import { ClientesModule } from './modules/clientes/clientes.module';
import { PedidosModule } from './modules/pedidos/pedidos.module';
import { SucursalesModule } from './modules/sucursales/sucursales.module';
import { EmpleadosModule } from './modules/empleados/empleados.module';
import { CajasModule } from './modules/cajas/cajas.module';
import { InfoBodegaModule } from './modules/info-bodega/info-bodega.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', '/public'),
    }),
    EventEmitterModule.forRoot(),
    AuthModule,
    CommonModule,
    PrismaModule,
    UsersModule,
    ProveedorModule,
    InventarioModule,
    ProductoModule,
    CategoriaModule,
    MarcaModule,
    DetallePedidoModule,
    TicketsModule,
    TicketsReportModule,
    PrinterModule,
    ClientesModule,
    PedidosModule,
    SucursalesModule,
    EmpleadosModule,
    CajasModule,
    InfoBodegaModule,
    
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
