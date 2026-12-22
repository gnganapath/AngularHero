import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-npm-library-update',
    templateUrl: './npm-library-update.component.html',
    styleUrls: ['./npm-library-update.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class NpmLibraryUpdateComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
