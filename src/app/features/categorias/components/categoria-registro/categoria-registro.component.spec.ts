import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductoRegistroComponent } from './categoria-registro.component';

describe('ProductoRegistroComponent', () => {
  let component: ProductoRegistroComponent;
  let fixture: ComponentFixture<ProductoRegistroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductoRegistroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductoRegistroComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
