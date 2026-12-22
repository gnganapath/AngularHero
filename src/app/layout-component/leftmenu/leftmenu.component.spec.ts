import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { Component } from '@angular/core';

import { LeftmenuComponent } from './leftmenu.component';

@Component({ template: '' })
class TestRouteComponent {}

describe('LeftmenuComponent', () => {
  let component: LeftmenuComponent;
  let fixture: ComponentFixture<LeftmenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LeftmenuComponent],
      imports: [
        TestRouteComponent,
        RouterTestingModule.withRoutes([
          { path: 'angular-intro', component: TestRouteComponent }
        ])
      ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeftmenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('navigates when a sidebar router link is clicked', async () => {
    const router = TestBed.inject(Router);
    const link: HTMLAnchorElement =
      fixture.nativeElement.querySelector('a[routerLink="/angular-intro"]');

    link.click();
    await fixture.whenStable();

    expect(router.url).toBe('/angular-intro');
  });
});
