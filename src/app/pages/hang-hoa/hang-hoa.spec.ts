import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HangHoa } from './hang-hoa';

describe('HangHoa', () => {
  let component: HangHoa;
  let fixture: ComponentFixture<HangHoa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HangHoa]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HangHoa);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
