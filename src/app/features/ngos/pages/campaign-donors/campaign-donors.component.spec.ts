import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignDonorsComponent } from './campaign-donors.component';

describe('CampaignDonorsComponent', () => {
  let component: CampaignDonorsComponent;
  let fixture: ComponentFixture<CampaignDonorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampaignDonorsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignDonorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
