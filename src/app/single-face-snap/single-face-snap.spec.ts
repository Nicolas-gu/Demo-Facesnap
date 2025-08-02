import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SingleFaceSnap } from './single-face-snap';

describe('SingleFaceSnap', () => {
  let component: SingleFaceSnap;
  let fixture: ComponentFixture<SingleFaceSnap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SingleFaceSnap]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SingleFaceSnap);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
