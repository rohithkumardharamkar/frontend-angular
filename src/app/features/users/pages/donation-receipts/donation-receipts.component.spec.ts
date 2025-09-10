import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DonationReceiptsComponent } from './donation-receipts.component';

describe('DonationReceiptsComponent', () => {
  let component: DonationReceiptsComponent;
  let fixture: ComponentFixture<DonationReceiptsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DonationReceiptsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DonationReceiptsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
