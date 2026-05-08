import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app';
import { IntroModule } from './features/intro/intro-module';
import { BookShellModule } from './features/book-shell/book-shell-module';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, IntroModule, BookShellModule],
  bootstrap: [AppComponent]
})
export class AppModule {}
