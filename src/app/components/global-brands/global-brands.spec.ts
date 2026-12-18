import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlobalBrands } from './global-brands';

describe('GlobalBrands', () => {
  let component: GlobalBrands;
  let fixture: ComponentFixture<GlobalBrands>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GlobalBrands],
    }).compileComponents();

    fixture = TestBed.createComponent(GlobalBrands);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
