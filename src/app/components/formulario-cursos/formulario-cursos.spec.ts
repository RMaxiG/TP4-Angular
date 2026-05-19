import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioCursos } from './formulario-cursos';

describe('FormularioCursos', () => {
  let component: FormularioCursos;
  let fixture: ComponentFixture<FormularioCursos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioCursos],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioCursos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
