import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageCoverComponent } from './page-cover-component';
import { CircularPhotoModule } from '../../shared/components/circular-photo/circular-photo-module';
import { PhotoSlotModule } from '../../shared/components/photo-slot/photo-slot-module';

@NgModule({
  declarations: [PageCoverComponent],
  imports: [CommonModule, CircularPhotoModule, PhotoSlotModule],
  exports: [PageCoverComponent]
})
export class PageCoverModule {}
