import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RegisterPage } from './components/register-page/register-page';
import { DoctorsAndTherapists } from './components/doctors-and-therapists/doctors-and-therapists';

@Component({
  imports: [RouterOutlet,RegisterPage,DoctorsAndTherapists],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('my-Queue-management');
}
