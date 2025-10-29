import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar';
import { Footer } from '../footer/footer';
import { AuthService } from '../../services/auth.services';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, NavbarComponent, Footer],
  templateUrl: './perfil.html',
})
export class PerfilComponent {
  usuario: any = null;

  constructor(private authService: AuthService) {
    this.loadUser();
  }

  async loadUser() {
    this.usuario = await this.authService.getCurrentUser();
  }
}