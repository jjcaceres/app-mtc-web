import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavHComponent } from '../shared/components/navbar/navbar.component';
import { HeaderComponent } from '../shared/components/header/header.component';
import { FooterComponent } from '../shared/components/footer/footer.component';

@Component({
  selector: 'app-features',
  imports: [RouterOutlet, NavHComponent, HeaderComponent, FooterComponent],
  templateUrl: './features.component.html',
  styleUrl: './features.component.scss'
})
export class FeaturesComponent {

}
