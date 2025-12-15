import { Component, computed, EventEmitter, input, Input, Output, output } from '@angular/core';

import { DUMMY_USERS } from './dummy-users';

const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  @Input({ required: true }) Id!: string;
  @Input({ required: true }) avatar!: string;
  @Input({ required: true }) name!: string;

  //@Output() select = new EventEmitter<string>();
  select = output<string>();

  // avatar = input.required<string>();
  // name = input.required<string>();

  // get imagePath() {
  //   return 'assets/users/' + this.avatar;
  // }

  // imagePath = computed(() => {
  //   return 'assets/users/' + this.avatar();
  // });
  onselectedUser() {
    this.select.emit(this.Id); //shouts at microphone
  }
}
