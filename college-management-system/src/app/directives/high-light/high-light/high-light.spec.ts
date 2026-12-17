import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HighLight } from './high-light';

describe('HighLight', () => {
  let component: HighLight;
  let fixture: ComponentFixture<HighLight>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HighLight],
    }).compileComponents();

    fixture = TestBed.createComponent(HighLight);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
