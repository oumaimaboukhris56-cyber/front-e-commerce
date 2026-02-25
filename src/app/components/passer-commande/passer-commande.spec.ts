import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PasserCommande } from './passer-commande';

describe('PasserCommande', () => {
  let component: PasserCommande;
  let fixture: ComponentFixture<PasserCommande>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PasserCommande]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PasserCommande);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
