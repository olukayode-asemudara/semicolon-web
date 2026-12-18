import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { WhatWeDo } from './components/what-we-do/what-we-do';
import { LearnMore } from './components/learn-more/learn-more';
import { GlobalBrands } from './components/global-brands/global-brands';
import { Testimonial } from './components/testimonial/testimonial';
import { Newsletter } from './components/newsletter/newsletter';
import { FooterMenu } from './components/footer-menu/footer-menu';
import { Socials } from './components/socials/socials';
import { Footer } from './components/footer/footer';

@Component({
  imports: [RouterOutlet, Header, Hero, WhatWeDo, LearnMore, GlobalBrands, Testimonial, Newsletter, FooterMenu, Socials, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('semicolon-web');
}
