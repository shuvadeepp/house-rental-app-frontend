import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-public-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div style="min-height: 100vh; display: flex; flex-direction: column">
      <header style="background: #fff; border-bottom: 1px solid var(--line)">
        <div class="container row between gap-16" style="padding-top: 16px; padding-bottom: 16px">
          <a routerLink="/" class="row gap-8" style="color: var(--ink)">
            <span class="logo">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>
            </span>
            <span style="font-size: 18px; font-weight: 700">Shuvadeep Residency</span>
          </a>
          <nav class="row gap-24" style="font-size: 14px; font-weight: 500">
            <a routerLink="/" fragment="units" style="color: var(--ink)">Available units</a>
            <a routerLink="/rules" routerLinkActive="active" style="color: var(--ink)">House rules</a>
            <a routerLink="/tenant" style="color: var(--ink)">Tenant login</a>
            <a routerLink="/owner" style="color: var(--ink)">Owner login</a>
          </nav>
        </div>
      </header>
      <main style="flex-grow: 1"><router-outlet /></main>
      <footer style="border-top: 1px solid var(--line); background: #fff">
        <div class="container row between gap-12 tiny" style="padding-top: 20px; padding-bottom: 20px">
          <span>© Shuvadeep Residency</span>
          <span>WhatsApp the owner: +91 XXXXX XXXXX</span>
        </div>
      </footer>
    </div>
  `,
  styles: `
    .logo { width: 36px; height: 36px; border-radius: 10px; background: var(--brand); display: inline-flex; align-items: center; justify-content: center; }
    .active { color: var(--brand) !important; }
  `,
})
export class PublicLayoutComponent {}
