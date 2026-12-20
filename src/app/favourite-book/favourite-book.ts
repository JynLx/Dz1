import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-favourite-book',
  styleUrl: './favourite-book.css',
  templateUrl: './favourite-book.html',
})
export class FavouriteBook {
  name: string = 'Fahrenheit 451';
  author: string = 'Ray Bradbury';
  publicationYear: number = 1953;
  genre: string = 'Dystopian fiction';
  pages: number = 156;
  urlPoster: string = "image01.png"
}
