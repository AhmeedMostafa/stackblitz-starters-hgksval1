import { Component } from '@angular/core';
import { UserService, User } from '../user.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent {
  constructor(public userService: UserService) {}

  get users() {
    return this.userService.getUsers();
  }

  onDelete(user: User) {
    this.userService.deleteUser(user);
  }
}