import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BillService } from '../../core/bill.service';
import { DamageService } from '../../core/damage.service';
import { TenancyService } from '../../core/tenancy.service';

@Component({
  selector: 'app-tenant-overview',
  imports: [RouterLink, DecimalPipe],
  template: `
    <div class="row between gap-12">
      <div class="stack gap-4">
        <h1 class="h1">Good evening, {{ firstName() }}</h1>
        <p class="small">Unit {{ t().unitCode }} · Shuvadeep Residency</p>
      </div>
      <a class="btn" routerLink="/tenant/repairs">Report an issue</a>
    </div>

    <section class="grid-2" style="align-items: stretch">
      @if (bill(); as b) {
        <div class="card-dark stack gap-12">
          <div class="row between gap-8">
            <span style="font-size: 13px; color: #c9cfcc; font-weight: 500">Rent for {{ b.month }}</span>
            @if (b.status === 'paid') { <span class="chip chip-ok">Paid</span> }
            @else { <span class="chip chip-warn">Due {{ b.dueDate }}</span> }
          </div>
          <div class="row gap-8" style="align-items: baseline">
            <span class="big">₹{{ bills.total(b) | number }}</span>
            <span style="font-size: 13px; color: #c9cfcc">rent ₹{{ b.rent | number }} + maintenance ₹{{ b.maintenance | number }}</span>
          </div>
          <div class="row between" style="font-size: 13px; color: #c9cfcc"><span>Bill #{{ b.id }}</span><span>Due {{ b.dueDate }}</span></div>
          <div class="row gap-8" style="margin-top: auto; padding-top: 6px">
            @if (b.status !== 'paid') {
              <button class="btn btn-light" type="button" style="font-weight: 700" (click)="bills.markPaid(b.id)">Pay ₹{{ bills.total(b) | number }} via UPI</button>
              <a class="btn btn-outline-light" routerLink="/tenant/rent">View bill</a>
            } @else {
              <span style="font-size: 14px; color: #bfe8dd">Paid {{ b.paidOn }} via {{ b.method }} · receipt sent on WhatsApp</span>
              <a class="btn btn-outline-light" routerLink="/tenant/rent">Receipt</a>
            }
          </div>
        </div>
      }

      <div class="card card-brand stack gap-12">
        <div class="row between gap-8">
          <span class="small" style="font-weight: 500">Advance payment · 2 months' rent</span>
          <span class="chip chip-ok">Held by owner</span>
        </div>
        <div class="row gap-8" style="align-items: baseline">
          <span class="big">₹{{ t().advancePaid | number }}</span>
          <span class="small">paid {{ t().advancePaidOn }} with application</span>
        </div>
        <span class="small" style="line-height: 1.5">Covers your last 2 months after you give notice — those months show as "Paid from advance".</span>
        <div style="margin-top: auto; padding-top: 6px">
          @if (!t().noticeDate) {
            <button class="btn" type="button" (click)="leave()">I want to leave — give notice</button>
          } @else {
            <div class="stack gap-4" style="background: var(--warn-bg); color: #4a3500; border-radius: 10px; padding: 10px 14px; font-size: 13px; line-height: 1.5">
              <strong style="font-size: 14px">Notice given {{ t().noticeDate }} · move-out {{ t().moveOutDate }}</strong>
              <span>Auto-set to +2 months; the last 2 months' rent is adjusted from your advance. Owner notified — only the owner can change this date.</span>
            </div>
          }
        </div>
      </div>
    </section>

    <section class="grid-2">
      <a class="card-sm row between gap-12" routerLink="/tenant/agreement" style="color: var(--ink)">
        <div class="stack" style="gap: 2px"><span class="tiny" style="font-weight: 500">Agreement</span>
          <strong style="font-size: 15px">Valid till {{ t().agreementEnds }} · v{{ t().agreementVersion }}</strong></div>
        <span style="font-size: 13px; font-weight: 600; color: var(--brand)">View</span>
      </a>
      @if (openRepair(); as r) {
        <a class="card-sm row between gap-12" routerLink="/tenant/repairs" style="color: var(--ink)">
          <div class="stack" style="gap: 2px"><span class="tiny" style="font-weight: 500">Open repair · #{{ r.id }}</span>
            <strong style="font-size: 15px">{{ r.title }}</strong></div>
          <span style="font-size: 13px; font-weight: 600; color: var(--brand)">Track</span>
        </a>
      }
    </section>
  `,
})
export class TenantOverviewComponent {
  readonly bills = inject(BillService);
  private readonly tenancy = inject(TenancyService);
  private readonly damage = inject(DamageService);

  readonly t = this.tenancy.tenancy;
  readonly bill = this.bills.currentTenantBill;

  firstName() { return this.t().tenantName.split(' ')[0]; }
  openRepair() { return this.damage.tenantRequests().find((r) => r.status !== 'resolved' && r.status !== 'rejected'); }
  leave() { this.tenancy.giveNotice(); }
}
