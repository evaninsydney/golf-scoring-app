import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompetitionDashboard } from './competition-dashboard';

describe('CompetitionDashboard', () => {
  let component: CompetitionDashboard;
  let fixture: ComponentFixture<CompetitionDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompetitionDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(CompetitionDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
