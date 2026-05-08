import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PhotoSlotComponent } from '../../shared/components/photo-slot/photo-slot-component';

@Component({
  selector: 'app-page-memories',
  standalone: false,
  templateUrl: './page-memories.html',
  styleUrls: ['./page-memories.scss'],
  encapsulation: ViewEncapsulation.None
})
export class PageMemoriesComponent {}
