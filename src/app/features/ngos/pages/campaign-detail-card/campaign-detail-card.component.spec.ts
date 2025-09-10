import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignDetailCardComponent } from './campaign-detail-card.component';

describe('CampaignDetailCardComponent', () => {
  let component: CampaignDetailCardComponent;
  let fixture: ComponentFixture<CampaignDetailCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampaignDetailCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignDetailCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
