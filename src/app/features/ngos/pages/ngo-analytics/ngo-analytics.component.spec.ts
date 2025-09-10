import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgoAnalyticsComponent } from './ngo-analytics.component';

describe('NgoAnalyticsComponent', () => {
  let component: NgoAnalyticsComponent;
  let fixture: ComponentFixture<NgoAnalyticsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgoAnalyticsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgoAnalyticsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
