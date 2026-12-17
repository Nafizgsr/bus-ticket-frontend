import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeroLogo } from './hero-logo';

describe('HeroLogo', () => {
  let component: HeroLogo;
  let fixture: ComponentFixture<HeroLogo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroLogo],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroLogo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
