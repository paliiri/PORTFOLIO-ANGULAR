import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';
import { Layout } from './layout/layout';
import { RouterModule } from '@angular/router';
import { Card } from './components/card/card';

@NgModule({
  declarations: [
    Layout,
    Header,
    Footer,
    Card
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [
    Layout,
    Header,
    Footer,
    Card
  ]
})
export class SharedModule { }
