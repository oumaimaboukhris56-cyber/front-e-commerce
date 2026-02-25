import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionProducts } from './gestion-products';

describe('GestionProducts', () => {
  let component: GestionProducts;
  let fixture: ComponentFixture<GestionProducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionProducts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionProducts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
