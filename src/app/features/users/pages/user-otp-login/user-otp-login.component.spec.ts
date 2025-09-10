import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserOtpLoginComponent } from './user-otp-login.component';

describe('UserOtpLoginComponent', () => {
  let component: UserOtpLoginComponent;
  let fixture: ComponentFixture<UserOtpLoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserOtpLoginComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserOtpLoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
