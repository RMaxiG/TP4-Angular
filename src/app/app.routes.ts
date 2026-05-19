import { Routes } from '@angular/router';
import { Punto1 } from './components/punto1/punto1';
import { Punto2 } from './components/punto2/punto2';
import { Punto3 } from './components/punto3/punto3';
import { FormularioCursos } from './components/formulario-cursos/formulario-cursos';

export const routes: Routes = [
    {path: 'punto-1', component: Punto1},
    {path: 'punto-2', component: Punto2},
    {path: 'punto-3', component: Punto3},
    {path: 'formulario-Cursos', component: FormularioCursos}
];
