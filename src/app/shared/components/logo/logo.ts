import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-logo',
  styleUrl: './logo.scss',
  templateUrl: './logo.html',
})
export class Logo {
  variant = input<'light' | 'dark'>('dark');
  size = input<'sm' | 'md' | 'lg'>('md');
  showText = input(true);
}
