import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Productos } from '../../models/productos/productos';
import { ProductosService } from '../../services/productos/productos.service';

@Component({
  selector: 'app-punto2',
  imports: [CommonModule],
  templateUrl: './punto2.html',
  styleUrl: './punto2.css',
})
export class Punto2 {
  productos: Array<Productos>;

  constructor(public productosService: ProductosService){
    this.productos = new Array<Productos>();
    this.productos = this.productosService.getProductos();
  }
  agregarAlCarrito(producto: Productos) {
    this.productosService.addCarrito(producto);
}
  quitarDelCarrito(producto: Productos) {
    this.productosService.removeCarrito(producto);
  }
 mostrarCarrito() {
  this.productosService.getCarrito();
  
}

}
