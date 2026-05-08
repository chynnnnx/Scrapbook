import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageThingsILoveComponent } from './page-things-i-love-component';
import { CircularPhotoModule } from '../../shared/components/circular-photo/circular-photo-module';

@NgModule({
  declarations: [PageThingsILoveComponent],
  imports: [CommonModule, CircularPhotoModule],
  exports: [PageThingsILoveComponent]
})
export class PageThingsILoveModule {}
