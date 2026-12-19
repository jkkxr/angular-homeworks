import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-animal',
  styleUrl: './animal.css',
  templateUrl: './animal.html',
})
export class Animal {
  animal:any={
    info:'There is something effortlessly calm about living with a cat. They move through a room with quiet grace, observe the world with intense curiosity, and treat every sunbeam like a personal sanctuary. Independent by nature yet surprisingly attentive, cats do not demand constant attention—which makes their trust and soft purring feel all the more genuine.'
  }

  url:string="./ccangh.png"
}
