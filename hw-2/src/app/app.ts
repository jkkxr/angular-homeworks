import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShortTextPipe } from './short-text-pipe';

@Component({
  imports: [CommonModule, ShortTextPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('hw-2');

  products = [​
    { id: 1, name: 'Book', price: 40.10, status: 'outOfStock', isFavorite: false, desc:"This is a book"},​
    { id: 2, name: 'Bag', price: 5000.20, status: 'available', isFavorite: true, desc:"This is a bag"},​
    { id: 3, name: 'Hoodie', price: 550.35, status: 'available', isFavorite: false, desc:"This is a hoodie"},​
    { id: 4, name: 'Ring', price: 1000000.67, status: 'outOfStock', isFavorite: true, desc:"This is a ring"}
  ];​

  limit=7
}
