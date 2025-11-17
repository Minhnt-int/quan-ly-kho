import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoiTac } from './doi-tac';

describe('DoiTac', () => {
  let component: DoiTac;
  let fixture: ComponentFixture<DoiTac>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoiTac]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoiTac);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
