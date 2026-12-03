import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TenancyService } from '../core/tenancy.service';

@Component({
  selector: 'app-tenant-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="shell">
      <nav class="shell-nav" style="background: #fff; border-right: 1px solid var(--line)" aria-label="Tenant navigation">
        <a routerLink="/" class="row gap-8" style="color: var(--ink); padding: 6px 8px 18px">
          <span class="logo">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>
          </span>
          <span style="font-size: 15px; font-weight: 700">Tenant portal</span>
        </a>
        <a class="nav-link" routerLink="/tenant" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Overview</a>
        <a class="nav-link" routerLink="/tenant/rent" routerLinkActive="active">Rent &amp; payments</a>
        <a class="nav-link" routerLink="/tenant/repairs" routerLinkActive="active">Repairs &amp; damage</a>
        <a class="nav-link" routerLink="/tenant/agreement" routerLinkActive="active">Agreement &amp; rules</a>
        <div class="stack" style="margin-top: auto; padding: 12px; border-radius: 10px; background: var(--bg); gap: 2px">
          <strong style="font-size: 14px">{{ tenancy().tenantName }}</strong>
          <span class="tiny">Unit {{ tenancy().unitCode }} · since {{ tenancy().startDate }}</span>
          <a routerLink="/owner" class="tiny" style="margin-top: 6px">Switch to owner view →</a>
        </div>
      </nav>
      <main class="shell-main"><router-outlet /></main>
    </div>
  `,
  styles: `
    .logo { width: 32px; height: 32px; border-radius: 9px; background: var(--brand); display: inline-flex; align-items: center; justify-content: center; }
    .nav-link { color: var(--ink); }
    .nav-link.active { background: var(--brand-tint); color: var(--brand-ink); font-weight: 600; }
  `,
})
export class TenantLayoutComponent {
  readonly tenancy = inject(TenancyService).tenancy;
}
