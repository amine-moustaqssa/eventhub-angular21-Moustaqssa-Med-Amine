import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventModel } from './event.model';

describe('EventModel', () => {
  let component: EventModel;
  let fixture: ComponentFixture<EventModel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventModel],
    }).compileComponents();

    fixture = TestBed.createComponent(EventModel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
