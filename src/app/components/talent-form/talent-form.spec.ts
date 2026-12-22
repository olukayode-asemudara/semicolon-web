import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TalentForm } from './talent-form';

describe('TalentForm', () => {
  let component: TalentForm;
  let fixture: ComponentFixture<TalentForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TalentForm],
    }).compileComponents();

    fixture = TestBed.createComponent(TalentForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
