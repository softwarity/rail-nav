import { Component, ContentChild, input, ChangeDetectionStrategy } from '@angular/core';
import { MatSidenavContainer, MatDrawerContainer } from '@angular/material/sidenav';
import { RailnavComponent } from './railnav.component';
import { RailnavAnchors } from './railnav-anchors';

@Component({
  selector: 'rail-nav-container',
  template: `
    <ng-content />
    @if (showBackdrop()) {
      <div
        class="railnav-backdrop"
        [class.visible]="railnav?.expanded()"
        [class.position-end]="railnav?.railPosition() === 'end'"
        (click)="railnav?.collapse()">
      </div>
    }
  `,
  styles: [`
    :host {
      display: block;
      position: relative;
      height: 100%;
      overflow: hidden;
    }

    .railnav-backdrop {
      position: absolute;
      top: 0;
      bottom: 0;
      left: var(--rail-nav-collapsed-width, 72px);
      right: 0;
      background: var(--rail-nav-backdrop-color, rgba(0, 0, 0, 0.4));
      z-index: 99;
      cursor: pointer;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease-in-out;
    }

    .railnav-backdrop.position-end {
      left: 0;
      right: var(--rail-nav-collapsed-width, 72px);
    }

    .railnav-backdrop.visible {
      opacity: 1;
      pointer-events: auto;
    }
  `],
  host: {
    'class': 'mat-drawer-container mat-sidenav-container'
  },
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [
    { provide: MatDrawerContainer, useExisting: RailnavContainerComponent },
    // Lets the rail's items and the content share their anchors (scroll-spy).
    RailnavAnchors
  ]
})
export class RailnavContainerComponent extends MatSidenavContainer {
  /** Whether to show backdrop when expanded */
  readonly showBackdrop = input(true);

  @ContentChild(RailnavComponent) railnav?: RailnavComponent;
}
