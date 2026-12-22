import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-redux-ngrx',
    templateUrl: './redux-ngrx.component.html',
    styleUrls: ['./redux-ngrx.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ReduxNgrxComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
