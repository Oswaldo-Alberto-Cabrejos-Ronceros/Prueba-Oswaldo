import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { VentaModule } from './venta/venta.module';
import { ProductoModule } from './producto/producto.module';

@Module({
  imports: [VentaModule, ProductoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
