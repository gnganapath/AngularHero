import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RouteTopicComponent } from '../route-topic.component';
import { ReduxNgrxComponent } from './redux-ngrx.component';

const routes: Routes = [
  {path:'', component: ReduxNgrxComponent ,
    children: [
      {path:'redux', component: RouteTopicComponent, data: {title: 'Redux'}},
      {path:'ngrx', component: RouteTopicComponent, data: {title: 'NgRx'}}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReduxNgrxRoutingModule { }
