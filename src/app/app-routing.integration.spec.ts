import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { AngularFeatureComponent } from './angular-intro/angular-feature/angular-feature.component';
import { AngularIntroComponent } from './angular-intro/angular-intro.component';
import { AppRoutingModule } from './app-routing.module';
import { RouteTopicComponent } from './route-topic.component';

describe('AppRoutingModule', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppRoutingModule]
    }).compileComponents();
  });

  it('loads a nested lazy route instead of redirecting to the dashboard', async () => {
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl(
      '/angular-intro/feature',
      AngularIntroComponent
    );

    expect(
      harness.fixture.debugElement.query(By.directive(AngularFeatureComponent))
    ).toBeTruthy();
    expect(TestBed.inject(Router).url).toBe('/angular-intro/feature');
  });

  it('activates every nested topic link', async () => {
    const harness = await RouterTestingHarness.create();
    const topicRoutes = [
      '/modules-components/module',
      '/modules-components/lazyloading',
      '/modules-components/eagerload',
      '/modules-components/components',
      '/modules-components/lifecycle',
      '/routing-navigation/approuting',
      '/routing-navigation/databinding',
      '/routing-navigation/twowaybinding',
      '/npm-library-update/npmrepos',
      '/npm-library-update/createnpmlibs',
      '/redux-ngrx/redux',
      '/redux-ngrx/ngrx',
      '/servicework-pwa-ssr/servicework',
      '/servicework-pwa-ssr/pwa',
      '/servicework-pwa-ssr/ssr',
      '/testing-unit-integrate-e2e/testing',
      '/testing-unit-integrate-e2e/unit',
      '/testing-unit-integrate-e2e/integration',
      '/testing-unit-integrate-e2e/e2e',
      '/security-owasp-prod-microUI/security',
      '/security-owasp-prod-microUI/owasp',
      '/security-owasp-prod-microUI/prodbuild',
      '/devtool-i18n-cheatsheet/devtools',
      '/devtool-i18n-cheatsheet/i18n',
      '/devtool-i18n-cheatsheet/cheatsheet'
    ];

    for (const url of topicRoutes) {
      await harness.navigateByUrl(url);

      expect(TestBed.inject(Router).url).toBe(url);
      expect(
        harness.fixture.debugElement.query(By.directive(RouteTopicComponent))
      ).toBeTruthy();
    }
  });

  it('navigates when a module-components topic link is clicked', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/modules-components');

    const routes = [
      ['module', 'App module - 5 parts'],
      ['lazyloading', 'Feature modules / lazy modules'],
      ['eagerload', 'Eager components'],
      ['components', 'Nested and sibling components'],
      ['lifecycle', 'Component lifecycle methods']
    ];

    for (const [path, title] of routes) {
      const link = harness.fixture.nativeElement.querySelector(
        `a[routerLink="/modules-components/${path}"]`
      ) as HTMLAnchorElement;
      expect(link).toBeTruthy();

      link.click();
      await harness.fixture.whenStable();
      harness.fixture.detectChanges();

      expect(TestBed.inject(Router).url).toBe(`/modules-components/${path}`);
      expect(
        harness.fixture.debugElement.query(By.directive(RouteTopicComponent))
          .nativeElement.textContent
      ).toContain(title);
    }
  });

  it('activates existing nested component routes', async () => {
    const harness = await RouterTestingHarness.create();
    const componentRoutes = [
      '/angular-intro/feature',
      '/angular-intro/angular-cli',
      '/angular-intro/devsetup',
      '/angular-intro/typescript-webpack',
      '/forms-binding/reactive-form',
      '/forms-binding/template-form',
      '/forms-binding/binding-event-attr-2way',
      '/http-client-services/http-client-api',
      '/http-client-services/rxjs-http',
      '/npm-library-update/npmlibs'
    ];

    for (const url of componentRoutes) {
      await harness.navigateByUrl(url);
      expect(TestBed.inject(Router).url).toBe(url);
    }
  });
});
