import { CreateVentaDto } from '../dto/create-venta.dto';
import { Venta } from '../entities/venta.entity';

export abstract class VentaRepository {
  abstract guardarVenta(venta: CreateVentaDto): Venta;
}
