import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Blowing } from './blowing';

describe('Blowing', () => {
  let component: Blowing;
  let fixture: ComponentFixture<Blowing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Blowing],
    }).compileComponents();

    fixture = TestBed.createComponent(Blowing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
