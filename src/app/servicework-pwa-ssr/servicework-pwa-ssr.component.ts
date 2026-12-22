import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-servicework-pwa-ssr',
    templateUrl: './servicework-pwa-ssr.component.html',
    styleUrls: ['./servicework-pwa-ssr.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ServiceworkPwaSsrComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
