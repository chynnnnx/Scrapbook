import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageClosingComponent } from './page-closing-component';
import { PhotoSlotModule } from '../../shared/components/photo-slot/photo-slot-module';

@NgModule({
  declarations: [PageClosingComponent],
  imports: [CommonModule, PhotoSlotModule],
  exports: [PageClosingComponent]
})
export class PageClosingModule {}
