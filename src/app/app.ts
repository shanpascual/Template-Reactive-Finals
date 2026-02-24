import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav>
      <button routerLink="/template-demo">Template-Driven</button>
      <button routerLink="/reactive-demo">Reactive Form</button>
    </nav>
    <hr>
    <router-outlet></router-outlet>
  `,
  styles: [`
    nav {
    display: flex;
    gap: 15px;
    justify-content: center;
    padding: 20px;
  }
  button {
    background: rgba(255, 255, 255, 0.2);
    border: 1px solid rgba(255, 255, 255, 0.3);
    color: white;
    padding: 10px 24px;
    border-radius: 30px;
    backdrop-filter: blur(10px);
    cursor: pointer;
    transition: all 0.3s ease;
    font-weight: 600;
  }
  button:hover {
    background: white;
    color: #764ba2;
  }
  `]
})
export class App {
  title = 'angular-forms';
}
