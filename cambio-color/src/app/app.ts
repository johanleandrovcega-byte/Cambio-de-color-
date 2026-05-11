import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App {

  color: string = 'yellow';

  cambiarColor(nuevoColor: string) {
    this.color = nuevoColor;
  }

}