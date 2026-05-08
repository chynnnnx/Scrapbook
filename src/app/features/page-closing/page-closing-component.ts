import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PhotoSlotComponent } from '../../shared/components/photo-slot/photo-slot-component';

@Component({
  selector: 'app-page-closing',
  standalone: false,
  templateUrl: './page-closing.html',
  styleUrls: ['./page-closing.scss'],
  encapsulation: ViewEncapsulation.None
})
export class PageClosingComponent {}
