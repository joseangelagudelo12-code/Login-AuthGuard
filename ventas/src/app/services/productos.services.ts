import { Injectable } from '@angular/core';

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  imagen: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductosService {
  private productos: Producto[] = [
    {
      id: 1,
      nombre: 'Laptop HP',
      precio: 1200,
      stock: 15,
      imagen: '/laptophp.jpg'
    },
    {
      id: 2,
      nombre: 'Mouse Logitech',
      precio: 25,
      stock: 50,
      imagen: 'mouselogitech.jpg'
    },
    {
      id: 3,
      nombre: 'Teclado Mecanico',
      precio: 80,
      stock: 30,
      imagen: '/tecladomecanico.jpg'
    },
  ];

  constructor() { }

  getProductos(): Producto[] {
    return this.productos;
  }
}