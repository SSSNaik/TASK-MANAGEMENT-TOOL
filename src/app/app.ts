import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './Components/header-component/header-component';
import { User } from './Components/user/user';
import { DUMMY_USERS } from './Components/user/dummy-users';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, User],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // protected readonly title = signal('angular-project');

  users = DUMMY_USERS;

  onselectedUser(id: string) {
    console.log('selected user with id' + id);
  }
}
