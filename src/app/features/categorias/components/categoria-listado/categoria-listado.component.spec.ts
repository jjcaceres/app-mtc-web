import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoriaListadoComponent } from './categoria-listado.component';

describe('CategoriaListadoComponent', () => {
  let component: CategoriaListadoComponent;
  let fixture: ComponentFixture<CategoriaListadoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoriaListadoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoriaListadoComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
