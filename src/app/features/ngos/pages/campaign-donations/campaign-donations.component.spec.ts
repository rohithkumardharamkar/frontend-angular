import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignDonationsComponent } from './campaign-donations.component';

describe('CampaignDonationsComponent', () => {
  let component: CampaignDonationsComponent;
  let fixture: ComponentFixture<CampaignDonationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampaignDonationsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignDonationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
