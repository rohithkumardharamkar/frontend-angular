import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecurringDonorsComponent } from './recurring-donors.component';

describe('RecurringDonorsComponent', () => {
  let component: RecurringDonorsComponent;
  let fixture: ComponentFixture<RecurringDonorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecurringDonorsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecurringDonorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
