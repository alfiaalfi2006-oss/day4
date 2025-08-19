import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navb } from './common/navb/navb';
import { Tophead } from './common/tophead/tophead';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navb,Tophead],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('apiday5');
}
