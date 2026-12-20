import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FavouriteBook } from './favourite-book/favourite-book';
import { FavouriteAnimal } from './favourite-animal/favourite-animal';
@Component({
  imports: [RouterOutlet, FavouriteBook, FavouriteAnimal],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Dz1');
}
