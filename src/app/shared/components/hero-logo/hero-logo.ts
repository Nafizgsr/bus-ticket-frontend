import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-hero-logo',
  styleUrl: './hero-logo.scss',
  templateUrl: './hero-logo.html',
})
export class HeroLogo {
  width = input<number | string>(440);
}
