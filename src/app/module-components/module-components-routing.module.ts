import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RouteTopicComponent } from '../route-topic.component';
import { ModuleComponentsComponent } from './module-components.component';

const routes: Routes = [
  {path:'', component: ModuleComponentsComponent, 
  children: [
    {path:'module', component: RouteTopicComponent, data: {title: 'App module - 5 parts'}},
    {path:'lazyloading', component: RouteTopicComponent, data: {title: 'Feature modules / lazy modules'}},
    {path:'eagerload', component: RouteTopicComponent, data: {title: 'Eager components'}},
    {path:'components', component: RouteTopicComponent, data: {title: 'Nested and sibling components'}},
    {path:'lifecycle', component: RouteTopicComponent, data: {title: 'Component lifecycle methods'}}
    ]
  }
  ];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ModuleComponentsRoutingModule { }
