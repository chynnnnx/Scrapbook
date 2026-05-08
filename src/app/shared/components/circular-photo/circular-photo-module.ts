import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CircularPhotoComponent } from './circular-photo-component';

@NgModule({
  declarations: [CircularPhotoComponent],
  imports: [CommonModule],
  exports: [CircularPhotoComponent]
})
export class CircularPhotoModule {}
