import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageMemoriesComponent } from './page-memories-component';
import { PhotoSlotModule } from '../../shared/components/photo-slot/photo-slot-module';

@NgModule({
  declarations: [PageMemoriesComponent],
  imports: [CommonModule, PhotoSlotModule],
  exports: [PageMemoriesComponent]
})
export class PageMemoriesModule {}
