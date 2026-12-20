import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-favourite-animal',
  styleUrl: './favourite-animal.css',
  templateUrl: './favourite-animal.html',
})
export class FavouriteAnimal {
  name: string = "Derial"
  type: string = "Dog"
  breed: string = "Golden Retriever"
  age: number = 7
  traits: any = ["kind", "naughty"]
  urlImage: string = "image.png"
}
