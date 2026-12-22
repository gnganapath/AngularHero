import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RouteTopicComponent } from '../route-topic.component';
import { RoutingNavigationComponent } from './routing-navigation.component';

const routes: Routes = [
  {path:'', component: RoutingNavigationComponent,
    children: [
      {path:'approuting', component: RouteTopicComponent, data: {title: 'Application routing'}},
      {path:'databinding', component: RouteTopicComponent, data: {title: 'Lazy module and child loading'}},
      {path:'twowaybinding', component: RouteTopicComponent, data: {title: 'Route guards and resolvers'}}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RoutingNavigationRoutingModule { }
