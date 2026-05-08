import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CircularPhotoComponent } from '../../shared/components/circular-photo/circular-photo-component';

@Component({
  selector: 'app-page-things-i-love',
  standalone: false,
  templateUrl: './page-things-i-love.html',
  styleUrls: ['./page-things-i-love.scss'],
  encapsulation: ViewEncapsulation.None
})
export class PageThingsILoveComponent {}
