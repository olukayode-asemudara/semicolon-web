import { Component, signal } from '@angular/core';
import {RouterOutlet} from '@angular/router'
import { Header } from './components/header/header'
import { FooterMenu } from './components/footer-menu/footer-menu';
import { Socials } from './components/socials/socials';
import { Footer } from './components/footer/footer';

@Component({
  imports: [RouterOutlet,
    Header,
    FooterMenu,
    Socials,
    Footer,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})

export class App {
  protected readonly title = signal('semicolon-web');
}
