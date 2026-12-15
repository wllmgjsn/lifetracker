import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../components/Header/header';
import { Footer } from '../components/Footer/footer';
import { Dashboard } from '../components/Dashboard/dashboard';

@Component({
  imports: [RouterOutlet, Header, Footer, Dashboard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('LifeTracker');
}
