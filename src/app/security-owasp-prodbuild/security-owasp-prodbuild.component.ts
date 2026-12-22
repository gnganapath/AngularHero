import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-security-owasp-prodbuild',
    templateUrl: './security-owasp-prodbuild.component.html',
    styleUrls: ['./security-owasp-prodbuild.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class SecurityOwaspProdbuildComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
