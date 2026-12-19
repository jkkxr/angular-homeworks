import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-book',
  styleUrl: './book.css',
  templateUrl: './book.html',
})
export class Book {
  book:any={
  bookTitle:'Colorless Tsukuru Tazaki and His Years of Pilgrimage',
  author:'Haruki Murakami',
  genre:'Contemporary fiction',
  pages:386,
  }
}
