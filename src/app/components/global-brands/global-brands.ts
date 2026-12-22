import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  imports: [NgFor],
  selector: 'app-global-brands',
  styleUrl: './global-brands.css',
  templateUrl: './global-brands.html',
})
export class GlobalBrands {
  brandLogos = [
    {
      brandImageUrl: '/images/britishcouncil.svg',
      brandAlt: 'british-council-image',
    },
    {
      brandImageUrl: '/images/airtel.svg',
      brandAlt: 'airtel-image',
    },
    {
      brandImageUrl: '/images/branch.svg',
      brandAlt: 'branch-image',
    },
    {
      brandImageUrl: '/images/cowrywise.svg',
      brandAlt: 'cowrywise-image',
    },
    {
      brandImageUrl: '/images/eatngo.svg',
      brandAlt: 'eatngo-image',
    },
    {
      brandImageUrl: '/images/fcmb.svg',
      brandAlt: 'fcmb-image',
    },
    {
      brandImageUrl: '/images/flutterwave.svg',
      brandAlt: 'flutterwave-image',
    },
    {
      brandImageUrl: '/images/fsi.svg',
      brandAlt: 'fsi-image',
    },
    {
      brandImageUrl: '/images/henley.svg',
      brandAlt: 'henley-business-school-image',
    },
    {
      brandImageUrl: '/images/huawei.svg',
      brandAlt: 'huawei-image',
    },
    {
      brandImageUrl: '/images/ihs.svg',
      brandAlt: 'ihs-image',
    },
    {
      brandImageUrl: '/images/interswitch.svg',
      brandAlt: 'interswitch-image',
    },
    {
      brandImageUrl: '/images/kpmg.svg',
      brandAlt: 'kpmg-image',
    },
    {
      brandImageUrl: '/images/karaabo.png',
      brandAlt: 'karaabo-image',
    },
    {
      brandImageUrl: '/images/lagosbusiness.svg',
      brandAlt: 'lagosbusiness-image',
    },
    {
      brandImageUrl: '/images/learnspace.svg',
      brandAlt: 'learnspace-image',
    },
    {
      brandImageUrl: '/images/liberty.svg',
      brandAlt: 'liberty-image',
    },
    {
      brandImageUrl: '/images/moniepoint.svg',
      brandAlt: 'moniepoint-image',
    },
    {
      brandImageUrl: '/images/mutual.svg',
      brandAlt: 'mutual-image',
    },
    {
      brandImageUrl: '/images/prudential.svg',
      brandAlt: 'prudential-image',
    },
    {
      brandImageUrl: '/images/stanbic.svg',
      brandAlt: 'stanbic-image',
    },
    {
      brandImageUrl: '/images/sterling.svg',
      brandAlt: 'sterling-image',
    },
    {
      brandImageUrl: '/images/uba.svg',
      brandAlt: 'uba-image',
    },
    {
      brandImageUrl: '/images/un.svg',
      brandAlt: 'un-image',
    },
    {
      brandImageUrl: '/images/union.svg',
      brandAlt: 'union-image',
    },
    {
      brandImageUrl: '/images/wellpass.svg',
      brandAlt: 'wellpass-image',
    },
    {
      brandImageUrl: '/images/wema.svg',
      brandAlt: 'wema-image',
    },
  ];
}
