import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PhotoSlotComponent } from './photo-slot-component';

@NgModule({
  declarations: [PhotoSlotComponent],
  imports: [CommonModule],
  exports: [PhotoSlotComponent]
})
export class PhotoSlotModule {}
