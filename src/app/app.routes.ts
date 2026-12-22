import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Careers } from './pages/careers/careers';
import { AboutUs } from './pages/about-us/about-us';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'careers', component: Careers },
  { path: 'about-us', component: AboutUs },
];
