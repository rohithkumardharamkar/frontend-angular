import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddingNgoComponent } from './adding-ngo.component';

describe('AddingNgoComponent', () => {
  let component: AddingNgoComponent;
  let fixture: ComponentFixture<AddingNgoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddingNgoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddingNgoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
