import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavoriteNgosComponent } from './favorite-ngos.component';

describe('FavoriteNgosComponent', () => {
  let component: FavoriteNgosComponent;
  let fixture: ComponentFixture<FavoriteNgosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavoriteNgosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FavoriteNgosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
