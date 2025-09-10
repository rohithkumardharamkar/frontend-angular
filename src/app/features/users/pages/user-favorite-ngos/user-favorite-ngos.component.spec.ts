import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserFavoriteNgosComponent } from './user-favorite-ngos.component';

describe('UserFavoriteNgosComponent', () => {
  let component: UserFavoriteNgosComponent;
  let fixture: ComponentFixture<UserFavoriteNgosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserFavoriteNgosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserFavoriteNgosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
