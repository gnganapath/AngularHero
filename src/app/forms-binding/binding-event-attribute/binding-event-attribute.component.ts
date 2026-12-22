import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-binding-event-attribute',
    templateUrl: './binding-event-attribute.component.html',
    styleUrls: ['./binding-event-attribute.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class BindingEventAttributeComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
