import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetEmployee } from './get-employee';

describe('GetEmployee', () => {
  let component: GetEmployee;
  let fixture: ComponentFixture<GetEmployee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GetEmployee]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetEmployee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
