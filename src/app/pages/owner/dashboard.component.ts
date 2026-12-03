import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApplicationService } from '../../core/application.service';
import { BillService } from '../../core/bill.service';
import { DamageService } from '../../core/damage.service';
import { TenancyService } from '../../core/tenancy.service';

@Component({
  selector: 'app-owner-dashboard',
  imports: [DecimalPipe, FormsModule, RouterLink],
  template: `
    <div class="row between gap-12">
      <div class="stack gap-4">
        <h1 class="h1">November 2026</h1>
        <p class="small">3 rentable units · 2 occupied · 1 listed</p>
      </div>
      <a class="btn btn-primary" routerLink="/owner/rent">Open rent &amp; bills</a>
    </div>

    <section class="grid-auto-sm">
      <div class="card-sm stack gap-4"><span class="tiny" style="font-weight: 500">Rent expected</span><strong class="kpi">₹{{ bills.expected() | number }}</strong><span class="tiny">2 bills issued on 1 Nov</span></div>
      <div class="card-sm stack gap-4"><span class="tiny" style="font-weight: 500">Collected</span><strong class="kpi" style="color: var(--brand-ink)">₹{{ bills.collected() | number }}</strong><span class="tiny">paid by UPI / cash</span></div>
      <div class="card-sm stack gap-4"><span class="tiny" style="font-weight: 500">Pending</span><strong class="kpi" style="color: #b45309">₹{{ bills.pending() | number }}</strong><span class="tiny">reminders sent automatically</span></div>
      <div class="card-sm stack gap-4"><span class="tiny" style="font-weight: 500">Needs your action</span><strong class="kpi">{{ apps.pendingCount() + damage.openCount() }}</strong>
        <span class="tiny">{{ apps.pendingCount() }} applications · {{ damage.openCount() }} damage request(s)</span></div>
    </section>

    @if (t().noticeDate) {
      <section class="notice row between gap-12">
        <div class="stack gap-4">
          <strong style="font-size: 15px; color: #4a3500">Notice to vacate · Unit {{ t().unitCode }} · {{ t().tenantName }}</strong>
          <span style="font-size: 13px; color: #6b4e12">Given {{ t().noticeDate }} · advance ₹{{ t().advancePaid | number }} covers the last 2 months' rent</span>
        </div>
        <div class="row gap-8">
          <label class="label" for="moveout" style="color: #4a3500">Move-out date</label>
          <input id="moveout" class="input" style="width: auto" [(ngModel)]="moveOut" placeholder="e.g. 15 Jan 2027" />
          <button class="btn btn-primary" type="button" (click)="save()">Update &amp; notify tenant</button>
          <a class="btn" routerLink="/owner/units">List Unit {{ t().unitCode }} for rent</a>
        </div>
      </section>
    } @else {
      <section class="card-sm row between gap-12">
        <span class="small">No tenant has given notice. When one presses "I want to leave", the move-out date appears here and can be edited.</span>
        <a class="btn btn-sm" routerLink="/tenant">Try it from the tenant view</a>
      </section>
    }

    <section class="grid-2">
      <div class="card stack gap-12">
        <h2 class="h2">Applications</h2>
        @for (a of apps.applications(); track a.id) {
          <div class="row between gap-8" style="border-bottom: 1px solid var(--line); padding-bottom: 10px">
            <div class="stack" style="gap: 2px"><strong style="font-size: 14px">{{ a.applicantName }}</strong><span class="tiny">{{ a.id }} · {{ a.submittedAgo }}</span></div>
            <span class="chip" [class.chip-ok]="a.status === 'approved'" [class.chip-warn]="a.status === 'visit_scheduled'">{{ a.status.replace('_', ' ') }}</span>
          </div>
        }
        <a routerLink="/owner/applications" style="font-size: 13px; font-weight: 600">Review applications →</a>
      </div>
      <div class="card stack gap-12">
        <h2 class="h2">Damage requests</h2>
        @for (r of damage.requests(); track r.id) {
          <div class="row between gap-8" style="border-bottom: 1px solid var(--line); padding-bottom: 10px">
            <div class="stack" style="gap: 2px"><strong style="font-size: 14px">{{ r.title }}</strong><span class="tiny">{{ r.id }} · Unit {{ r.unitCode }} · {{ r.reportedOn }}</span></div>
            <span class="chip" [class.chip-warn]="r.status === 'submitted'" [class.chip-ok]="r.status === 'approved' || r.status === 'in_progress'">{{ r.status.replace('_', ' ') }}</span>
          </div>
        }
        <a routerLink="/owner/damage" style="font-size: 13px; font-weight: 600">Review damage requests →</a>
      </div>
    </section>
  `,
  styles: `.kpi { font-size: 26px; letter-spacing: -.01em; }`,
})
export class OwnerDashboardComponent {
  readonly bills = inject(BillService);
  readonly apps = inject(ApplicationService);
  readonly damage = inject(DamageService);
  private readonly tenancy = inject(TenancyService);
  readonly t = this.tenancy.tenancy;
  moveOut = this.t().moveOutDate ?? '';

  save(): void {
    if (this.moveOut) this.tenancy.setMoveOut(this.moveOut);
  }
}
