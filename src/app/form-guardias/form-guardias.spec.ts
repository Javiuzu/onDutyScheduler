import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormGuardias } from './form-guardias';

describe('FormGuardias', () => {
  let component: FormGuardias;
  let fixture: ComponentFixture<FormGuardias>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormGuardias]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormGuardias);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
