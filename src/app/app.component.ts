import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div style="padding: 20px;">
      <h1>User Management</h1>
      <hr>
      <app-register></app-register>
      <hr>
      <app-user-list></app-user-list>
    </div>
  `,
  styleUrls: ['./app.component.css']
})
export class AppComponent {}