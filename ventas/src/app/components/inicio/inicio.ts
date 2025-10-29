import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar';
import { Footer } from '../footer/footer';
import { ProductosService } from '../../services/productos.services';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, NavbarComponent , Footer],
  templateUrl: './inicio.html',
})
export class InicioComponent {
  totalProductos: number = 0;
  totalCategorias: number = 0;

  constructor(private productosService: ProductosService) {
    const productos = this.productosService.getProductos();
    this.totalProductos = productos.length;
  }
}