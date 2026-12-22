import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';

@Component({
    selector: 'app-leftmenu',
    templateUrl: './leftmenu.component.html',
    styleUrls: ['./leftmenu.component.less'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class LeftmenuComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  navigateRoute(primaryUrl: string): Promise<boolean> {
    return this.router.navigateByUrl(`/${primaryUrl}`);
  }
}
