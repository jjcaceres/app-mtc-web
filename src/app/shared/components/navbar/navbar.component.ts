import { Component, inject, OnInit } from '@angular/core';
import { MenuService } from '../../services/menu.service';
import { MenuItem } from '../../models/menu.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [
    RouterLink
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavHComponent implements OnInit{

  menuSections: MenuItem[] = [];
  private menuService= inject(MenuService)

  ngOnInit(): void {
     this.menuSections = this.menuService.getMenuSections();
  }

  isShoMenu() {
    this.menuService.toggleMenu();
  }

}
