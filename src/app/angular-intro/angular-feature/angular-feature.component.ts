import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-angular-feature',
    templateUrl: './angular-feature.component.html',
    styleUrls: ['./angular-feature.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AngularFeatureComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
