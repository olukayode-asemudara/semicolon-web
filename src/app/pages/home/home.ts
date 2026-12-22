import { Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { WhatWeDo } from '../../components/what-we-do/what-we-do';
import { LearnMore } from '../../components/learn-more/learn-more';
import { GlobalBrands } from '../../components/global-brands/global-brands';
import { Testimonial } from '../../components/testimonial/testimonial';
import { Newsletter } from '../../components/newsletter/newsletter';

@Component({
  imports: [
    Hero,
    WhatWeDo,
    LearnMore,
    GlobalBrands,
    Testimonial,
    Newsletter,
  ],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
