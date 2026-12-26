import { NgClass, NgStyle } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [FormsModule, NgClass, NgStyle],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  
  products = [
    {id: 1, name: 'Book', isAvailable: true, quantity: 3, isPromotional: true},
    {id: 2, name: 'Bag', isAvailable: false, quantity: 0, isPromotional: false},
    {id: 3, name: 'Hoodie', isAvailable: true, quantity: 15, isPromotional: true},
    {id: 4, name: 'Ring', isAvailable: true, quantity: 4, isPromotional: false},
    {id: 5, name: 'Sunglasses', isAvailable: false, quantity: 0, isPromotional: false}
  ]

  points = 0;
  addPoints(){
    if(this.points <= 95){
      this.points += 5;
    }
  }

  subPoints(){
    if(this.points >= 5){
      this.points -= 5
    }
  }

  statuses = [
    {text: 'Потрібно підтягнути знання', class: 'red'},
    {text: 'Гарний результат', class: 'orange'},
    {text: 'Відмінний результат!', class: 'green'}
  ]

  getCurrStatus(){
    if(this.points < 60){
      return this.statuses[0]
    }
    else if(this.points >= 60 && this.points <= 79){
      return this.statuses[1]
    }
    else{
      return this.statuses[2]
    }
  }
}
