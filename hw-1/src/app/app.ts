import { Component, signal } from '@angular/core';
import { Book } from './book/book';
import { Animal } from './animal/animal';

@Component({
  imports: [Book, Animal],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('hw1_angular');
}
