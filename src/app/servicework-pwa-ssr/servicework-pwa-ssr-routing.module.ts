import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RouteTopicComponent } from '../route-topic.component';
import { ServiceworkPwaSsrComponent } from './servicework-pwa-ssr.component';

const routes: Routes = [
  {
    path: '',
    component: ServiceworkPwaSsrComponent,
    children: [
      {path:'servicework', component: RouteTopicComponent, data: {title: 'Service workers'}},
      {path:'pwa', component: RouteTopicComponent, data: {title: 'Progressive web apps'}},
      {path:'ssr', component: RouteTopicComponent, data: {title: 'Server-side rendering'}}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ServiceworkPwaSsrRoutingModule { }
