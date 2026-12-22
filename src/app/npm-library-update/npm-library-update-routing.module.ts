import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RouteTopicComponent } from '../route-topic.component';
import { NpmLibraryUpdateComponent } from './npm-library-update.component';
import { ChartcomboComponent } from './chartcombo/chartcombo.component';

const routes: Routes = [
  {path:'', component: NpmLibraryUpdateComponent,
    children: [
      {path:'npmrepos', component: RouteTopicComponent, data: {title: 'NPM repositories and package configuration'}},
      {path:'createnpmlibs', component: RouteTopicComponent, data: {title: 'Creating and publishing NPM libraries'}},
      {path:'npmlibs', component: ChartcomboComponent}

    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NpmLibraryUpdateRoutingModule { }
