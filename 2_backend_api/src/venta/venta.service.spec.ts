import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { VentaService } from './venta.service';
import { VentaRepository } from './repositories/venta.repository';
import { VentaMemoriaRepository } from './repositories/venta-memoria.repository';

describe('VentaService', () => {
  let service: VentaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        VentaService,
        {
          provide: VentaRepository,
          useClass: VentaMemoriaRepository,
        },
      ],
    }).compile();

    service = module.get<VentaService>(VentaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('registra venta cuando hay stock suficiente', () => {
    const venta = service.registrarVenta({ idProducto: 1, cantidad: 4 });
    expect(venta).toEqual({ id: 1, idProducto: 1, cantidad: 4 });
  });

  it('lanza ConflictException (409) cuando no hay stock suficiente', () => {
    expect(() =>
      service.registrarVenta({ idProducto: 2, cantidad: 10 }),
    ).toThrow(ConflictException);
  });

  it('lanza BadRequestException (400) cuando la cantidad es invalida', () => {
    expect(() =>
      service.registrarVenta({ idProducto: 1, cantidad: 0 }),
    ).toThrow(BadRequestException);
  });

  it('lanza NotFoundException (404) cuando el producto no existe', () => {
    expect(() =>
      service.registrarVenta({ idProducto: 999, cantidad: 1 }),
    ).toThrow(NotFoundException);
  });
});
