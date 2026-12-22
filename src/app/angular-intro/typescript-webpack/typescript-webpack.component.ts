import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-typescript-webpack',
    templateUrl: './typescript-webpack.component.html',
    styleUrls: ['./typescript-webpack.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class TypescriptWebpackComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
