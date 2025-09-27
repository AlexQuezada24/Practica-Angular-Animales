import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Tarjeta } from '../tarjeta/tarjeta';
import { Card } from '../interface/card';
import { Output } from '@angular/core';
import { EventEmitter } from '@angular/core';


@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, Tarjeta, FormsModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.scss']
})
export class Menu {
  mostrarFormulario = false;
  indiceSeleccionado: number =0;
  nuevoAnimal: Card = {
    imagen: '', 
    titulo: '',
    descripcion: '',
    razas: ''
  };

  cards: Card[] = [
    {
      imagen: 'img/rata.jpg',
      titulo: 'Hamster',
      descripcion: 'Rata chistosa',
      razas: ['hamster ruso', 'hamster sirio', 'hamster chino'],
    },

    {

      imagen: 'img/gato.jpg',
      titulo: 'Gato',
      descripcion: 'Gato malote',
      razas: ['gato persa', 'gato siamés', 'gato esfinge'],
    },
  ];

  guardarAnimal() {
    const animalACrear: Card = {
      titulo: this.nuevoAnimal.titulo,
      descripcion: this.nuevoAnimal.descripcion,
      imagen: `img/${this.nuevoAnimal.imagen}`, 
      razas: this.nuevoAnimal.razas
    };

    this.cards.unshift(animalACrear);

    this.cancelar();
  }

  cancelar() {
    this.mostrarFormulario = false;
    this.nuevoAnimal = {
      imagen: '',
      titulo: '',
      descripcion: '',
      razas: ''
    };
  }

    recibirValor(valorRecibido: number) {
    this.indiceSeleccionado = valorRecibido;
    console.log("El indice seleccionado fue:" + valorRecibido);
  }
}