import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PhotoSlotComponent } from '../../shared/components/photo-slot/photo-slot-component';

@Component({
  selector: 'app-page-letter',
  standalone: false,
  templateUrl: './page-letter.html',
  styleUrls: ['./page-letter.scss'],
  encapsulation: ViewEncapsulation.None
})
export class PageLetterComponent {}
