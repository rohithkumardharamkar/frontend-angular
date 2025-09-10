import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddcampaignsComponent } from './addcampaigns.component';

describe('AddcampaignsComponent', () => {
  let component: AddcampaignsComponent;
  let fixture: ComponentFixture<AddcampaignsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddcampaignsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddcampaignsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
