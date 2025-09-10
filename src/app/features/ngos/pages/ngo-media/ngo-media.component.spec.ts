import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgoMediaComponent } from './ngo-media.component';

describe('NgoMediaComponent', () => {
  let component: NgoMediaComponent;
  let fixture: ComponentFixture<NgoMediaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgoMediaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgoMediaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
