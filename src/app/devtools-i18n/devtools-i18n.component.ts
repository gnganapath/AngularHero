import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-devtools-i18n',
    templateUrl: './devtools-i18n.component.html',
    styleUrls: ['./devtools-i18n.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class DevtoolsI18nComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
