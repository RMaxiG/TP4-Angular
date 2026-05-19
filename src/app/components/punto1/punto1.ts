import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Eventos } from '../../models/eventos/eventos';
import { EventosService } from '../../services/eventos/eventos.service';

@Component({
  selector: 'app-punto1',
  imports: [CommonModule],
  templateUrl: './punto1.html',
  styleUrl: './punto1.css',
})
export class Punto1 {

  contador: number = 0;
  eventos: Array<Eventos>;


  constructor(private eventosService: EventosService){
    this.eventos = new Array<Eventos>();
    this.eventos = this.eventosService.getEventos();
  }

  siguiente(): void {
    this.contador++;
    // Si el contador supera el largo del arreglo, vuelve al inicio (0)
    if (this.contador >= this.eventos.length) {
      this.contador = 0;
    }
  }

  anterior(): void {
    this.contador--;
    // Si el contador baja de 0, va al último elemento
    if (this.contador < 0) {
      this.contador = this.eventos.length - 1;
    }
  }
}
