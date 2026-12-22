import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RouteTopicComponent } from '../route-topic.component';
import { TestingUnitIntegrateE2eComponent } from './testing-unit-integrate-e2e.component';

const routes: Routes = [
  { path: '', component: TestingUnitIntegrateE2eComponent,
    children: [
      {path:'testing', component: RouteTopicComponent, data: {title: 'Testing overview'}},
      {path:'unit', component: RouteTopicComponent, data: {title: 'Unit testing with Jasmine'}},
      {path:'integration', component: RouteTopicComponent, data: {title: 'Integration testing with Karma'}},
      {path:'e2e', component: RouteTopicComponent, data: {title: 'End-to-end testing with Cypress'}}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TestingUnitIntegrateE2eRoutingModule { }
