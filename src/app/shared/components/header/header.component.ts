import { Component } from '@angular/core';
import { MenuService } from '../../services/menu.service';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  username = sessionStorage.getItem('username') ?? 'Usuario';
  inicial = this.username.charAt(0).toUpperCase();

  constructor(private menuService: MenuService) { }

  isShoMenu() {
    this.menuService.toggleMenu();
  }
}
