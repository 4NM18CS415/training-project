import { Component, OnInit } from '@angular/core';
import { FormGroup, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  title: any = 'Rahul';
  userInput: string = '';
  num1: number = 10;
  num2: number = 5;
  result: any;

  ngOnInit() {
    setTimeout(() => {
      this.title = 'I got changes after 3 seconds';
    }, 5000);
  }
  image1: string = 'assets/random.jpeg';
  isImageClicked: boolean = false;
  numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  status = 'active';
  date = new Date();
  signUpForm: any;

  constructor() {}

  add() {
    const res = this.num1 + this.num2;
    this.result = `sum is ${res}`;
    return this.result;
  }
  sub() {
    const res = this.num1 - this.num2;
    this.result = `sum is ${res}`;
  }
  displayText() {
    this.isImageClicked = !this.isImageClicked;
  }
  changeStatus() {
    if (this.status === 'active') this.status = 'inactive';
    else if (this.status === 'inactive') {
      this.status = 'unknown';
    } else if (this.status === 'unknown') {
      this.status = 'active';
    }
  }
}

// Each module will be consist of atleast 1 component

// components consists of 4 things :

// 1. .component.ts : It is a typescript file which consists of the logic part of the component and it connects all the component files in this file.

// 2. .component.html : It is a html file which consists of the UI part of the component.

// 3. .component.scss/.component.css : It is a style file which consists of the styling part of the component.

// 4. .component.spec.ts : It is a testing file which consists of the testing part of the component.

// Typescript Basics
// 1. Interfaces : In TypeScript, an interface is a powerful way to define the shape of an object
// — its structure, properties, and types — without specifying implementation.
// Think of it as a contract that objects must follow.
// EX : interface User {
//   id: number;
//   name: string;
//   isActive: boolean;
// }

// const rahul: User = {
//   id: 1,
//   name: 'Rahul NK',
//   isActive: true
// };

// 2. Classes :In TypeScript, classes are blueprints for creating objects with shared structure and behavior.
// They support object-oriented programming features like inheritance, encapsulation, and polymorphism —
// all with strong typing.

// class User {
//   name: string;
//   age: number;

//   constructor(name: string, age: number) {
//     this.name = name;
//     this.age = age;
//   }

//   greet(): string {
//     return `Hello, ${this.name}!`;
//   }
// }

// const rahul = new User('Rahul NK', 28);
// console.log(rahul.greet()); // Hello, Rahul NK!

// 3. Generics : Generics allow you to define a component (function, class, interface)
// that works with any type, while still enforcing type safety.

// interface ApiResponse<T> {
//   data: T;
//   success: boolean;
// }

// const userResponse: ApiResponse<{ name: string }> = {
//   data: { name: 'Rahul' },
//   success: true
// };
