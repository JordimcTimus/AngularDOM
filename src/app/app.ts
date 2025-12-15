import {Component, OnInit, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  yellowSubmarine,
  changeSize,
  countWords,
  CrearImagen,
  veureValors,
  } from '../Funcions';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected readonly title = signal('AngularDOM');

  numParaules: number = 0;

  ngOnInit() {

    let exercici1 = document.getElementById("Titol")!;
    exercici1.innerHTML = exercici1.innerHTML.toUpperCase();
    let exercici2 = document.getElementById('url')!;
    exercici2.innerText = document.URL;

    yellowSubmarine("Titol");
    changeSize("taula");

    let exercici6 = document.getElementById("text")!;
    this.numParaules = countWords(exercici6.innerHTML);

    CrearImagen("Imagen");
  }
  onSelectChange() {
    veureValors("select", "div");
  }
}
