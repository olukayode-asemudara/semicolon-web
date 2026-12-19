import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../button/button';

@Component({
  imports: [NgFor, RouterLink, Button],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  links = [
    {
      name: 'Individuals',
      url: '/individuals',
    },
    {
      name: 'Businesses',
      url: '/businesses',
    },
    {
      name: 'About us',
      url: '/about-us',
    },
    {
      name: 'Careers',
      url: '/careers',
    },
    {
      name: 'Impact',
      url: '/our-impact',
    },
  ];
}
