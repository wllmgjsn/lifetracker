import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainCard } from '../components/MainCard/main-card';
import { Header } from '../components/Header/header';

@Component({
  imports: [RouterOutlet, MainCard, Header],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('LifeTracker');
}
