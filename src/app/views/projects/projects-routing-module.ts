import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Catalog } from './catalog/catalog';
import { Detail } from './detail/detail';

const routes: Routes = [
  { path: "", component: Catalog },
  { path: ":id", component: Detail }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProjectsRoutingModule { }
