import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Button } from '../button/button';

@Component({
  imports: [NgFor, RouterLink, Button, RouterLinkActive],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  logoUrl = '/images/logo.svg';
  logoAlt = 'logo-image';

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
