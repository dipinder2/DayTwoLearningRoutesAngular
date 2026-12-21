import { Component, inject } from '@angular/core';
import { User } from '../../services/user';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
    name = inject(User).username;
}
