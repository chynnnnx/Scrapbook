import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CircularPhotoComponent } from '../../shared/components/circular-photo/circular-photo-component';
import { PhotoSlotComponent } from '../../shared/components/photo-slot/photo-slot-component';

@Component({
  selector: 'app-page-cover',
  standalone: false,
  templateUrl: './page-cover.html',
  styleUrls: ['./page-cover.scss'],
  encapsulation: ViewEncapsulation.None
})
export class PageCoverComponent {}
