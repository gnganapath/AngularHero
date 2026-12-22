import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-mat-ui',
    templateUrl: './mat-ui.component.html',
    styleUrls: ['./mat-ui.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class MatUiComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
