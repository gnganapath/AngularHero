import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-ag-grid',
    templateUrl: './ag-grid.component.html',
    styleUrls: ['./ag-grid.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AgGridComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
