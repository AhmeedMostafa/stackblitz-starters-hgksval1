import { Component } from '@angular/core';
import { UserService } from '../user.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private userService: UserService) {}

  onSignUp() {
    this.errorMessage = '';
    if (!this.username || !this.password) {
      this.errorMessage = 'Please fill in all fields.';
      return;
    }
    if (this.userService.usernameExists(this.username)) {
      this.errorMessage = 'Error: Username already exists!';
      return;
    }
    this.userService.addUser({ username: this.username, password: this.password });
    this.username = '';
    this.password = '';
  }
}