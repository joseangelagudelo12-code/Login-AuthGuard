import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar';
import { Footer } from '../footer/footer';
import { ProductosService, Producto } from '../../services/productos.services';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, NavbarComponent, Footer],
  templateUrl: './productos.html',
})
export class ProductosComponent {
  productos: Producto[] = [];

  constructor(private productosService: ProductosService) {
    this.productos = this.productosService.getProductos();
  }
}