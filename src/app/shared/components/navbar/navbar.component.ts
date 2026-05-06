import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MenuService } from '../../services/menu.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavHComponent implements OnInit {
  private menuService = inject(MenuService);
  private router = inject(Router);

  ngOnInit(): void {}

  isShoMenu() {
    this.menuService.toggleMenu();
  }

  cerrarSesion() {
    sessionStorage.clear();
    this.router.navigate(['/consulta']);
  }
}
