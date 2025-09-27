import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Layout } from './shared/layout/layout';
import { Main } from './views/maim/main';
import { Contacts } from './views/contacts/contacts';


const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', component: Main },
      { path: 'projects', loadChildren: () => import('./views/projects/projects-module').then(m => m.ProjectsModule) },
      { path: 'contacts', component: Contacts },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
