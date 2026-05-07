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
import { ProveedorModule } from './proveedor/proveedor.module';
import { InventarioModule } from './inventario/inventario.module';
import { ProductoModule } from './producto/producto.module';
import { CategoriaModule } from './categoria/categoria.module';
import { MarcaModule } from './marca/marca.module';
import { DetallePedidoModule } from './detalle-pedido/detalle-pedido.module';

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
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
