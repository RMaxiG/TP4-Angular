import { Injectable } from '@angular/core';
import { Productos } from '../../models/productos/productos';

@Injectable({
  providedIn: 'root',
})
export class ProductosService {
  productos: Array<Productos>;
  carrito: Array<Productos>;


  constructor() {
    this.productos = new Array<Productos>();
    this.carrito = new Array<Productos>();
    this.productos.push(new Productos("Laptop Pro", "Computadora de alto rendimiento para desarrollo", "https://picsum.photos/id/0/400/250", 1500,0));
    this.productos.push(new Productos("Smartphone X", "Teléfono inteligente con pantalla de 6.7 pulgadas", "https://picsum.photos/id/160/400/250", 999,0));
    this.productos.push(new Productos("Auriculares Bluetooth", "Sonido de alta fidelidad con cancelación de ruido", "https://picsum.photos/id/48/400/250", 250,0));
    this.productos.push(new Productos("Monitor 4K", "Pantalla de 27 pulgadas ideal para diseño gráfico", "https://picsum.photos/id/201/400/250", 450,0));
    this.productos.push(new Productos("Teclado Mecánico", "Teclado RGB con switches de larga duración", "https://picsum.photos/id/119/400/250", 120,0));
    this.productos.push(new Productos("Mouse Gamer", "Sensor óptico de alta precisión y botones programables", "https://picsum.photos/id/4/400/250", 80,0));
    this.productos.push(new Productos("Tablet Air", "Ligera y potente, ideal para ilustración digital", "https://picsum.photos/id/367/400/250", 600,0));
    this.productos.push(new Productos("Cámara Mirrorless", "Captura video en 4K y fotos profesionales", "https://picsum.photos/id/250/400/250", 1200,0));
    this.productos.push(new Productos("Smartwatch Sport", "Seguimiento de actividad física y notificaciones", "https://picsum.photos/id/175/400/250", 200,0));
}

  addCarrito(producto: Productos) {
    const itemExistente = this.carrito.find(p => p.nombre === producto.nombre);
    if (itemExistente) {
      itemExistente.cantidad++;
    } else {
      producto.cantidad = 1;
      this.carrito.push(producto);
    }
  }

  removeCarrito(producto: Productos) {
    const itemExistente = this.carrito.find(p => p.nombre === producto.nombre);
    if (itemExistente) {
      if (itemExistente.cantidad > 1) {
        itemExistente.cantidad--;
      } else {
        const index = this.carrito.indexOf(itemExistente);
        this.carrito.splice(index, 1);
      }
    }
  }

  getProductos() {
    return this.productos;
  }
  getCarrito() {
    return this.carrito;
  }
}
