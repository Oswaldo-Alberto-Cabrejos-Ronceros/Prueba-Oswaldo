import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateVentaDto } from './dto/create-venta.dto';
import { Venta } from './entities/venta.entity';
import { VentaRepository } from './repositories/venta.repository';

@Injectable()
export class VentaService {
  constructor(private readonly ventaRepository: VentaRepository) {}

  registrarVenta(dto: CreateVentaDto): Venta {
    if (
      typeof dto?.idProducto !== 'number' ||
      dto.idProducto <= 0 ||
      typeof dto.cantidad !== 'number' ||
      dto.cantidad <= 0
    ) {
      throw new BadRequestException('Datos de venta inválidos');
    }

    return this.ventaRepository.guardarVenta(dto);
  }
}
