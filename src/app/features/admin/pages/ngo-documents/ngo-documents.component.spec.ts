import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgoDocumentsComponent } from './ngo-documents.component';

describe('NgoDocumentsComponent', () => {
  let component: NgoDocumentsComponent;
  let fixture: ComponentFixture<NgoDocumentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgoDocumentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgoDocumentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
