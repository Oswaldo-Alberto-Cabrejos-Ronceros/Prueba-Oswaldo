import { Module } from '@nestjs/common';
import { VentaController } from './venta.controller';
import { VentaService } from './venta.service';
import { VentaRepository } from './repositories/venta.repository';
import { VentaMemoriaRepository } from './repositories/venta-memoria.repository';

@Module({
  controllers: [VentaController],
  providers: [
    VentaService,
    {
      provide: VentaRepository,
      useClass: VentaMemoriaRepository,
    },
  ],
})
export class VentaModule {}
