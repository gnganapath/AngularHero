import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-leftmenu',
    templateUrl: './leftmenu.component.html',
    styleUrls: ['./leftmenu.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class LeftmenuComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
}
