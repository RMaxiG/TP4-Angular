import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

interface Carta {
  id: number;
  valor: string;       // Símbolo, emoji o clase de icono (ej: '🌸', '🌻')
  volteada: boolean;
  encontrada: boolean;
}

@Component({
  selector: 'app-punto3',
  imports: [CommonModule],
  templateUrl: './punto3.html',
  styleUrls: ['./punto3.css']
})
export class Punto3 implements OnInit {
  // Configuración e iconos de las 6 parejas
  iconos: string[] = ['🌸', '🌻', '🌹', '🌷', '🌾', '🍀'];
  tablero: Carta[] = [];
  
  // Selección del jugador
  cartasSeleccionadas: Carta[] = [];
  
  // Estado del juego
  juegoIniciado: boolean = false;
  intentos: number = 0;
  maxIntentos: number = 10; // Puedes ajustar el límite de intentos "XX" aquí
  bloquearTablero: boolean = false;
  mensaje: string = '';

  ngOnInit() {
    this.inicializarTablero();
  }

  // Crea el arreglo de 12 elementos con 6 parejas y las mezcla
  inicializarTablero() {
    let cartasDobles: string[] = [...this.iconos, ...this.iconos];
    // Algoritmo de Fisher-Yates para barajar aleatoriamente
    for (let i = cartasDobles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cartasDobles[i], cartasDobles[j]] = [cartasDobles[j], cartasDobles[i]];
    }

    this.tablero = cartasDobles.map((valor, index) => ({
      id: index,
      valor: valor,
      volteada: false,
      encontrada: false
    }));
  }

  iniciarJuego() {
    this.juegoIniciado = true;
    this.intentos = this.maxIntentos;
    this.mensaje = '¡Juego iniciado! Tienes ' + this.intentos + ' intentos.';
    this.reiniciarEstadoCartas();
  }

  reiniciarJuego() {
    this.inicializarTablero();
    this.cartasSeleccionadas = [];
    this.bloquearTablero = false;
    this.juegoIniciado = false;
    this.intentos = 0;
    this.mensaje = 'Presiona INICIAR para jugar.';
  }

  reiniciarEstadoCartas() {
    this.tablero.forEach(c => {
      c.volteada = false;
      c.encontrada = false;
    });
    this.cartasSeleccionadas = [];
  }

  // Manejo del clic en cada carta
  seleccionarCarta(carta: Carta) {
    // Validaciones de clics prohibidos según la consigna
    if (!this.juegoIniciado || this.bloquearTablero || carta.volteada || carta.encontrada) {
      return;
    }

    // Permitir voltear solo si hay espacio en la selección (máximo 2)
    if (this.cartasSeleccionadas.length < 2) {
      carta.volteada = true;
      this.cartasSeleccionadas.push(carta);
    }
  }

  // El botón "INTENTAR" valida el par seleccionado
  verificarIntento() {
    if (this.cartasSeleccionadas.length !== 2) {
      this.mensaje = 'Debes seleccionar exactamente 2 cartas primero.';
      return;
    }

    this.bloquearTablero = true;
    const [carta1, carta2] = this.cartasSeleccionadas;

    if (carta1.valor === carta2.valor) {
      // Coincidencia
      carta1.encontrada = true;
      carta2.encontrada = true;
      this.mensaje = '¡Encontraste una pareja!';
      this.cartasSeleccionadas = [];
      this.bloquearTablero = false;
      this.verificarVictoriaO_Derrota();
    } else {
      // Fallo: Se vuelven a tapar después de un breve delay y se resta un intento
      this.mensaje = 'No coinciden. Menos un intento.';
      setTimeout(() => {
        carta1.volteada = false;
        carta2.volteada = false;
        this.cartasSeleccionadas = [];
        this.intentos--;
        this.bloquearTablero = false;
        this.verificarVictoriaO_Derrota();
      }, 1000);
    }
  }

  verificarVictoriaO_Derrota() {
    const todasEncontradas = this.tablero.every(c => c.encontrada);

    if (todasEncontradas) {
      this.mensaje = '🎉 ¡Felicidades! Has ganado el juego.';
      this.juegoIniciado = false;
    } else if (this.intentos <= 0) {
      this.mensaje = '❌ Te has quedado sin intentos. ¡Juego terminado!';
      this.juegoIniciado = false;
      // Revelar todas para mostrar la solución
      this.tablero.forEach(c => c.volteada = true);
    }
  }
}