import { Component } from '@angular/core';
import { Button } from '../button/button';
import { NgFor } from '@angular/common';

@Component({
  imports: [Button, NgFor],
  selector: 'app-learn-more',
  styleUrl: './learn-more.css',
  templateUrl: './learn-more.html',
})
export class LearnMore {
  enumImages = [
    {
      imageUrl: '/images/hire.svg',
      imageAlt: 'hire image',
    },
    {
      imageUrl: '/images/learn.svg',
      imageAlt: 'learning image',
    },
    {
      imageUrl: '/images/train.svg',
      imageAlt: 'training-image',
    },
  ];
}
