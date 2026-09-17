import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { SharedData } from './pages/shared/sharedData';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  providers: [SharedData],
})
export class App {
  //siteTitle: string;

  public sharedData = inject(SharedData);
  private router = inject(Router);
  //protected readonly title = signal(this.sharedData.siteTitle);

  constructor() {
    //this.siteTitle = this.title();
    //console.log('App component initialized with site title:', this.siteTitle);
  }
}
