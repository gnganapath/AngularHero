import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-routing-navigation',
    templateUrl: './routing-navigation.component.html',
    styleUrls: ['./routing-navigation.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class RoutingNavigationComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
