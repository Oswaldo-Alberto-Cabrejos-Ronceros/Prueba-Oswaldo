import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Producto } from '../../producto/entities/producto.entity';
import { CreateVentaDto } from '../dto/create-venta.dto';
import { Venta } from '../entities/venta.entity';
import { VentaRepository } from './venta.repository';

@Injectable()
export class VentaMemoriaRepository extends VentaRepository {
  private readonly productos: Producto[] = [
    { id: 1, nombre: 'Producto 1', stock: 10 },
    { id: 2, nombre: 'Producto 2', stock: 5 },
    { id: 3, nombre: 'Producto 3', stock: 0 },
  ];

  private readonly ventas: Venta[] = [];
  private nextId = 1;

  guardarVenta(venta: CreateVentaDto): Venta {
    const producto = this.productos.find((p) => p.id === venta.idProducto);
    if (!producto) {
      throw new NotFoundException('Producto no encontrado');
    }

    if (producto.stock < venta.cantidad) {
      throw new ConflictException('Stock insuficiente');
    }

    const stockAnterior = producto.stock;
    try {
      producto.stock -= venta.cantidad;
      const nuevaVenta: Venta = {
        id: this.nextId++,
        idProducto: venta.idProducto,
        cantidad: venta.cantidad,
      };
      this.ventas.push(nuevaVenta);
      return nuevaVenta;
    } catch (error) {
      producto.stock = stockAnterior;
      throw error;
    }
  }
}
