import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgoChatComponent } from './ngo-chat.component';

describe('NgoChatComponent', () => {
  let component: NgoChatComponent;
  let fixture: ComponentFixture<NgoChatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgoChatComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgoChatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
