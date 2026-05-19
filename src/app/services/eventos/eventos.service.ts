import { Injectable } from '@angular/core';
import { Eventos } from '../../models/eventos/eventos';


@Injectable({
  providedIn: 'root',
})
export class EventosService {

  eventos: Array<Eventos>;

  constructor() { 
    this.eventos = Array<Eventos>();
    this.eventos.push(new Eventos("League of Legends", "Es un videojuego de estrategia y arena de batalla multijugador en línea (MOBA) gratuito para PC, donde dos equipos de cinco jugadores compiten por destruir el Nexo enemigo" , "https://images.steamusercontent.com/ugc/2010328424759555731/7167A3ECE235D7D7E9CDD5E866E9C556F20C22BD/?imw=5000&imh=5000&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"));
    this.eventos.push(new Eventos("Counter Strike 2", "Es un shooter táctico en primera persona multijugador, lanzado por Valve en septiembre de 2023 como actualización gratuita de CS:GO." , "https://gaming-cdn.com/images/products/9459/orig/counter-strike-2-pc-mac-juego-steam-cover.jpg?v=1742208833")); 
    this.eventos.push(new Eventos("Fornite", "Es una serie de juegos creados por Epic Games en 2017. Los usuarios pueden jugar con o contra otros para alcanzar ciertos objetivos, dependiendo del tipo que estén jugando." , "https://e-sports-chile.cl/wp-content/uploads/2024/10/fortnite-1920x1080-hd-cvavgntkwzkn72rg.jpg"))
}

 getEventos(){
  return this.eventos;
 
 }
}