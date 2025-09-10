import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FraudDetectComponent } from './fraud-detect.component';

describe('FraudDetectComponent', () => {
  let component: FraudDetectComponent;
  let fixture: ComponentFixture<FraudDetectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FraudDetectComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FraudDetectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
