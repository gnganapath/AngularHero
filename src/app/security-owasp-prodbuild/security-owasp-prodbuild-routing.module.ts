import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RouteTopicComponent } from '../route-topic.component';
import { SecurityOwaspProdbuildComponent } from './security-owasp-prodbuild.component';

const routes: Routes = [
  {path:'', component: SecurityOwaspProdbuildComponent,
    children: [
      {path:'security', component: RouteTopicComponent, data: {title: 'Angular security'}},
      {path:'owasp', component: RouteTopicComponent, data: {title: 'OWASP'}},
      {path:'prodbuild', component: RouteTopicComponent, data: {title: 'Production builds'}}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SecurityOwaspProdbuildRoutingModule { }
