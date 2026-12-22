import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-angular-devsetup',
    templateUrl: './angular-devsetup.component.html',
    styleUrls: ['./angular-devsetup.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AngularDevsetupComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
