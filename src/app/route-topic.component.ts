import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-route-topic',
  standalone: true,
  template: '<h2>{{ title }}</h2>'
})
export class RouteTopicComponent {
  readonly title: string = inject(ActivatedRoute).snapshot.data['title'];
}
