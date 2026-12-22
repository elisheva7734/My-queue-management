import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DoctorsAndTherapists } from './doctors-and-therapists';

describe('DoctorsAndTherapists', () => {
  let component: DoctorsAndTherapists;
  let fixture: ComponentFixture<DoctorsAndTherapists>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoctorsAndTherapists],
    }).compileComponents();

    fixture = TestBed.createComponent(DoctorsAndTherapists);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
