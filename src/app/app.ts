import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { User } from './user/user';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,User],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('passing-Data-from-Parent-to-child-component');
  userName = "Aman";
  onUserChange(user:string)
  {
     this.userName=user
  }
}
