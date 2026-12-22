import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-testing-unit-integrate-e2e',
    templateUrl: './testing-unit-integrate-e2e.component.html',
    styleUrls: ['./testing-unit-integrate-e2e.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class TestingUnitIntegrateE2eComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
