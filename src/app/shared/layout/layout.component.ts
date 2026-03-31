import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet, NavigationEnd } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { AuthUser } from '../../models/interfaces';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layout.component.html',
})
export class LayoutComponent implements OnInit, OnDestroy {
  user: AuthUser | null = null;
  pageTitle = 'Dashboard';
  private sub!: Subscription;

  menuItems = [
    { route: '/dashboard', label: 'Dashboard', icon: '📊' },
    { route: '/accounts', label: 'Cuentas', icon: '🏦' },
    { route: '/categories', label: 'Categorías', icon: '🏷️' },
    { route: '/transactions', label: 'Transacciones', icon: '💳' },
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.sub = this.authService.currentUser$.subscribe((u) => (this.user = u));
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => {
        const item = this.menuItems.find((m) =>
          this.router.url.startsWith(m.route)
        );
        this.pageTitle = item?.label || 'Dashboard';
      });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
