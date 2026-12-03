import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ApplicationService } from '../core/application.service';
import { DamageService } from '../core/damage.service';

@Component({
  selector: 'app-owner-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="shell">
      <nav class="shell-nav" style="background: var(--ink); color: #fff" aria-label="Owner navigation">
        <a routerLink="/" class="row gap-8" style="color: #fff; padding: 6px 8px 18px">
          <span class="logo">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>
          </span>
          <span style="font-size: 15px; font-weight: 700">Owner panel</span>
        </a>
        @for (l of links; track l.path) {
          <a class="nav-link" [routerLink]="l.path" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: l.exact ?? false }">
            {{ l.label }}
            @if (l.badge === 'apps' && apps.pendingCount() > 0) { <span class="count">{{ apps.pendingCount() }}</span> }
            @if (l.badge === 'damage' && damage.openCount() > 0) { <span class="count warn">{{ damage.openCount() }}</span> }
          </a>
        }
        <div class="stack" style="margin-top: auto; padding: 12px; border-radius: 10px; background: #2e3533; gap: 2px">
          <strong style="font-size: 14px">Shuvadeep</strong>
          <span style="font-size: 12px; color: #b4bcb9">Owner · Shuvadeep Residency</span>
          <a routerLink="/tenant" style="font-size: 12px; margin-top: 6px; color: #8fd3c4">Switch to tenant view →</a>
        </div>
      </nav>
      <main class="shell-main">
        <div class="topbar">
          <div class="search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7472" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
            <input type="search" placeholder="Search screens…" aria-label="Search screens" [value]="query()" (input)="query.set($any($event.target).value)" (keydown.enter)="openFirst()" (keydown.escape)="query.set('')" />
            @if (query().trim()) {
              <ul class="results">
                @for (l of filtered(); track l.path) {
                  <li><a [routerLink]="l.path" (click)="query.set('')">{{ l.label }}</a></li>
                } @empty {
                  <li class="none">No screen matches "{{ query() }}"</li>
                }
              </ul>
            }
          </div>
        </div>
        <router-outlet />
      </main>
    </div>
  `,
  styles: `
    .logo { width: 32px; height: 32px; border-radius: 9px; background: var(--brand); display: inline-flex; align-items: center; justify-content: center; }
    .nav-link { color: #d5dad8; }
    .nav-link:hover { color: #fff; }
    .nav-link.active { background: #2e3533; color: #fff; font-weight: 600; }
    .count { margin-left: auto; min-width: 20px; height: 20px; border-radius: 10px; background: var(--brand); color: #fff; font-size: 11px; display: inline-flex; align-items: center; justify-content: center; padding: 0 6px; }
    .count.warn { background: #d97706; }
    .topbar.topbar { display: flex; flex-direction: row; justify-content: center; gap: 0; }
    .search { position: relative; display: flex; align-items: center; gap: 8px; height: 44px; width: min(460px, 100%); padding: 0 14px; border-radius: 10px; background: #fff; border: 1px solid var(--line-strong); }
    .search input { flex: 1; min-width: 0; background: transparent; border: 0; outline: 0; font-size: 14px; color: var(--ink); }
    .search:focus-within { outline: 2px solid var(--brand); outline-offset: 1px; }
    .results { position: absolute; top: 100%; left: 0; right: 0; margin: 6px 0 0; padding: 6px; list-style: none; background: #fff; border: 1px solid var(--line); border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,.08); z-index: 10; }
    .results a { display: block; padding: 10px 12px; border-radius: 8px; color: var(--ink); font-size: 14px; }
    .results a:hover { background: var(--brand-tint); }
    .results .none { padding: 10px 12px; font-size: 13px; color: var(--faint); }
  `,
})
export class OwnerLayoutComponent {
  readonly apps = inject(ApplicationService);
  readonly damage = inject(DamageService);
  private readonly router = inject(Router);

  readonly links: { path: string; label: string; exact?: boolean; badge?: 'apps' | 'damage' }[] = [
    { path: '/owner', label: 'Dashboard', exact: true },
    { path: '/owner/units', label: 'Units & floors' },
    { path: '/owner/applications', label: 'Applications', badge: 'apps' },
    { path: '/owner/rent', label: 'Rent & bills' },
    { path: '/owner/damage', label: 'Damage requests', badge: 'damage' },
    { path: '/owner/agreements', label: 'Agreements & rules' },
  ];

  readonly query = signal('');
  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    return q ? this.links.filter((l) => l.label.toLowerCase().includes(q)) : this.links;
  });

  openFirst(): void {
    const first = this.filtered()[0];
    if (first) { this.router.navigateByUrl(first.path); this.query.set(''); }
  }
}
