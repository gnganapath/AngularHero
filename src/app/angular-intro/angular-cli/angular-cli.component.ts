import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-angular-cli',
    templateUrl: './angular-cli.component.html',
    styleUrls: ['./angular-cli.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AngularCliComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
