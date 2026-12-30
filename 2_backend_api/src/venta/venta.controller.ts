import { Body, Controller, Post } from '@nestjs/common';
import { CreateVentaDto } from './dto/create-venta.dto';
import { VentaService } from './venta.service';

@Controller('ventas')
export class VentaController {
  constructor(private readonly ventaService: VentaService) {}

  @Post()
  create(@Body() createVentaDto: CreateVentaDto) {
    return this.ventaService.registrarVenta(createVentaDto);
  }
}
