import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageLetterComponent } from './page-letter-component';
import { PhotoSlotModule } from '../../shared/components/photo-slot/photo-slot-module';

@NgModule({
  declarations: [PageLetterComponent],
  imports: [CommonModule, PhotoSlotModule],
  exports: [PageLetterComponent]
})
export class PageLetterModule {}
