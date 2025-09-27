import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Main } from './views/maim/main';
import { SharedModule } from './shared/shared-module';
import { Contacts } from './views/contacts/contacts';

@NgModule({
  declarations: [
    App,
    Main,
    Contacts

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    SharedModule
  ],

  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
