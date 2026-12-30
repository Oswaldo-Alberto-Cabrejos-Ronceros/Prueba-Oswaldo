import { Test, TestingModule } from '@nestjs/testing';
import { VentaController } from './venta.controller';
import { VentaService } from './venta.service';
import { VentaRepository } from './repositories/venta.repository';
import { VentaMemoriaRepository } from './repositories/venta-memoria.repository';

describe('VentaController', () => {
  let controller: VentaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VentaController],
      providers: [
        VentaService,
        {
          provide: VentaRepository,
          useClass: VentaMemoriaRepository,
        },
      ],
    }).compile();

    controller = module.get<VentaController>(VentaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('debe registrar una venta', () => {
    const venta = controller.create({ idProducto: 1, cantidad: 3 });
    expect(venta).toEqual({ id: 1, idProducto: 1, cantidad: 3 });
  });
});
