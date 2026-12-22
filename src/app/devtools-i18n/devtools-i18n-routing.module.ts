import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RouteTopicComponent } from '../route-topic.component';
import { DevtoolsI18nComponent } from './devtools-i18n.component';

const routes: Routes = [
  {path:'', component: DevtoolsI18nComponent,
  children: [
    {path:'devtools', component: RouteTopicComponent, data: {title: 'Developer tools'}},
    {path:'i18n', component: RouteTopicComponent, data: {title: 'Internationalization'}},
    {path:'cheatsheet', component: RouteTopicComponent, data: {title: 'Cheat sheet'}}
  ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DevtoolsI18nRoutingModule { }
