import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookShellComponent } from './book-shell-component';
import { PageCoverModule } from '../page-cover/page-cover-module';
import { PageLetterModule } from '../page-letter/page-letter-module';
import { PageMemoriesModule } from '../page-memories/page-memories-module';
import { PageThingsILoveModule } from '../page-things-i-love/page-things-i-love-module';
import { PageClosingModule } from '../page-closing/page-closing-module';
import { PageCakeModule } from '../page-cake/page-cake-module';

@NgModule({
  declarations: [BookShellComponent],
  imports: [
    CommonModule,
    PageCoverModule,
    PageLetterModule,
    PageMemoriesModule,
    PageThingsILoveModule,
    PageClosingModule,
    PageCakeModule
  ],
  exports: [BookShellComponent]
})
export class BookShellModule {}
