import { Component, computed, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { AuthService } from '../../services/auth/auth-service';
import { DialogModule } from 'primeng/dialog';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';

@Component({
  imports: [ButtonModule,OverlayBadgeModule,IconFieldModule,InputIconModule,InputTextModule,DialogModule],
  selector: 'app-top-bar',
  styleUrl: './top-bar.scss',
  templateUrl: './top-bar.html',
})
export class TopBar {
  logoutVisible = false;
  userName = computed(() => this.auth.currentUser()?.fullName ?? '');

  userInitials = computed(() => {
    const parts = this.userName().trim().split(' ').filter(p => p);
    if (parts.length === 0) return '';
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  });

  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  routeName = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      startWith(null),
      map(() => {
        let r = this.router.routerState.snapshot.root;
        while (r.firstChild) r = r.firstChild;
        return r.data['routeName'] ?? '';
      })
    ),
    { initialValue: '' }
  );

  onLogout() {
    this.logoutVisible = true;
  }

  confirmLogout() {
    this.logoutVisible = false;
    this.auth.logout();
  }
}
