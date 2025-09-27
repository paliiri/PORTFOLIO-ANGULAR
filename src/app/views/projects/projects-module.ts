import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectsRoutingModule } from './projects-routing-module';
import { Catalog } from './catalog/catalog';
import { Detail } from './detail/detail';
import { SharedModule } from '../../shared/shared-module';

@NgModule({
  declarations: [
    Catalog,
    Detail
  ],
  imports: [
    CommonModule,
    ProjectsRoutingModule,
    SharedModule
  ]
})
export class ProjectsModule { }
