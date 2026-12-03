import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UnitService } from '../../core/unit.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink, DecimalPipe],
  template: `
    <section class="container hero">
      <div class="stack gap-16" style="flex: 1 1 420px">
        <span class="chip chip-ok" style="align-self: flex-start; padding: 6px 12px; font-size: 13px">
          {{ units.availableCount() }} unit{{ units.availableCount() === 1 ? '' : 's' }} available now
        </span>
        <h1 style="font-size: 44px; line-height: 1.1; font-weight: 700; letter-spacing: -0.02em">
          Independent floors for rent in a family-owned building
        </h1>
        <p class="lead" style="font-size: 17px; line-height: 1.6">
          Four-floor house with separate entrances, 24-hour water, covered parking and the owner living on site.
          Apply online, pay rent online and stay in touch with the owner.
        </p>
        <div class="row gap-12">
          <a class="btn btn-primary" style="min-height: 48px; padding: 0 24px" routerLink="/apply">Apply now</a>
          <a class="btn" style="min-height: 48px; padding: 0 24px" routerLink="/" fragment="units">See the units</a>
        </div>
        <div class="row gap-24 small">
          <span>Sector 7, Bhubaneswar</span><span>2 BHK units</span><span>Family-only building</span>
        </div>
      </div>
      <div class="gallery">
        <div class="photo-ph" style="grid-column: span 2; height: 240px; background: #d9e4e0">Building front — photo</div>
        <div class="photo-ph" style="height: 140px; background: #e6e0d4; color: #5a5244">Living room — photo</div>
        <div class="photo-ph" style="height: 140px; background: #dce2ea; color: #45505e">Terrace — photo</div>
      </div>
    </section>

    <section id="units" class="container stack gap-16" style="padding-top: 32px; padding-bottom: 32px">
      <div class="row between gap-12" style="align-items: flex-end">
        <div class="stack gap-4">
          <h2 style="font-size: 28px; font-weight: 700; letter-spacing: -0.01em">Units in the building</h2>
          <p class="lead">Status is live — the owner switches a floor on or off for rent from the admin panel.</p>
        </div>
      </div>
      <div class="grid-auto" style="grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px">
        @for (u of units.units(); track u.id) {
          <article class="unit">
            <div class="unit-photo" [class.occ]="u.status === 'occupied'">
              <span class="chip" [class.chip-ok]="u.status === 'available'" [class.chip-busy]="u.status === 'occupied'" style="position: absolute; top: 12px; left: 12px">
                {{ u.status === 'available' ? 'Available' : 'Occupied' }}
              </span>
            </div>
            <div class="stack gap-8" style="padding: 18px; flex-grow: 1">
              <div class="row between"><h3 class="h3">{{ u.name }}</h3><span class="small">{{ u.areaSqft | number }} sq ft</span></div>
              <p class="small" style="line-height: 1.5">{{ u.description }}</p>
              <div class="row between" style="margin-top: auto; padding-top: 8px">
                <div><span style="font-size: 20px; font-weight: 700">₹{{ u.monthlyRent | number }}</span><span class="small"> / month</span></div>
                @if (u.status === 'available' && u.isListed) {
                  <a class="btn btn-primary" routerLink="/apply" [queryParams]="{ unit: u.id }">Apply</a>
                } @else {
                  <button class="btn" type="button" disabled style="color: var(--faint)">Notify me</button>
                }
              </div>
            </div>
          </article>
        }
        <article class="card" style="background: #f0f2f0; border-style: dashed; display: flex; flex-direction: column; justify-content: center; gap: 8px; min-height: 200px">
          <h3 class="h3" style="color: var(--muted)">Ground &amp; 1st floor</h3>
          <p class="small" style="line-height: 1.5">Owner's residence — not for rent. The owner is available on site for any help.</p>
        </article>
      </div>
    </section>

    <section class="container grid-auto-sm" style="padding-bottom: 32px; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px">
      @for (s of steps; track s.n) {
        <div class="card-sm stack gap-8">
          <span style="font-size: 13px; font-weight: 600; color: var(--brand)">Step {{ s.n }}</span>
          <strong style="font-size: 16px">{{ s.title }}</strong>
          <p class="small" style="line-height: 1.5">{{ s.body }}</p>
        </div>
      }
    </section>

    <section class="container" style="padding-bottom: 48px">
      <div class="row between gap-24" style="background: var(--ink); color: #fff; border-radius: 16px; padding: 28px">
        <div class="stack gap-4" style="flex: 1 1 360px">
          <strong style="font-size: 20px">House rules &amp; regulations</strong>
          <span style="font-size: 14px; color: #c9cfcc; line-height: 1.5">Quiet hours, rent due dates, visitors, and what to do when something breaks. Every tenant also sees these in their portal.</span>
        </div>
        <a class="btn btn-light" style="min-height: 48px" routerLink="/rules">Read the rules</a>
      </div>
    </section>
  `,
  styles: `
    .hero { padding-top: 48px; padding-bottom: 24px; display: flex; flex-wrap: wrap; gap: 40px; align-items: center; }
    .gallery { flex: 1 1 420px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
    .unit { background: #fff; border: 1px solid var(--line); border-radius: 16px; overflow: hidden; display: flex; flex-direction: column; }
    .unit-photo { height: 160px; background: #d9e4e0; position: relative; }
    .unit-photo.occ { background: #e6e0d4; }
  `,
})
export class HomeComponent {
  readonly units = inject(UnitService);
  readonly steps = [
    { n: 1, title: 'Apply online in 5 minutes', body: 'Fill the form, add your passport-size photo and ID, and pay the 2-month advance with your application.' },
    { n: 2, title: 'Visit and get approved', body: 'The owner schedules a visit and approves in the app. Your agreement is generated and shared for acceptance.' },
    { n: 3, title: 'Pay rent from your phone', body: 'Every month you get a bill with a pay link. Receipts, history and repair requests live in your tenant portal.' },
  ];
}
