import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaiDat } from './cai-dat';

describe('CaiDat', () => {
  let component: CaiDat;
  let fixture: ComponentFixture<CaiDat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaiDat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CaiDat);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
