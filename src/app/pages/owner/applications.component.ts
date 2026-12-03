import { Component, inject } from '@angular/core';
import { ApplicationService } from '../../core/application.service';
import { UnitService } from '../../core/unit.service';

@Component({
  selector: 'app-owner-applications',
  template: `
    <div class="stack gap-4">
      <h1 class="h1">Applications</h1>
      <p class="small">Every new application also reaches you on WhatsApp.</p>
    </div>
    <section class="full-grid">
      @for (a of apps.applications(); track a.id) {
        <article class="card stack gap-12">
          <div class="row between gap-8" style="align-items: flex-start">
            <div class="stack gap-4">
              <strong style="font-size: 16px">{{ a.applicantName }} · #{{ a.id }}</strong>
              <span class="small">{{ a.occupation }} · family of {{ a.familyMembers }} · move-in {{ a.moveIn || 'flexible' }} · {{ a.expectedStay }}</span>
              <span class="tiny">For {{ units.byId(a.unitId)?.name }} · {{ a.submittedAgo }} · {{ a.phone }}</span>
            </div>
            <span class="chip" [class.chip-ok]="a.status === 'approved'" [class.chip-warn]="a.status === 'visit_scheduled'" [class.chip-bad]="a.status === 'rejected'">
              {{ a.status === 'visit_scheduled' ? 'Visit scheduled · ' + a.visitAt : a.status === 'pending' ? 'New' : a.status[0].toUpperCase() + a.status.slice(1) }}
            </span>
          </div>
          <div class="row gap-8">
            @for (d of a.documents; track d) { <span class="chip">{{ d }} ✓</span> }
            <span class="chip">Advance ₹{{ (units.byId(a.unitId)?.monthlyRent ?? 0) * 2 }} paid</span>
          </div>

          @if (a.status === 'pending' || a.status === 'visit_scheduled') {
            <div class="row gap-8">
              <button class="btn btn-primary" type="button" (click)="apps.approve(a.id)">Approve &amp; create tenant</button>
              @if (a.status === 'pending') { <button class="btn" type="button" (click)="apps.schedule(a.id, 'Sun 11 am')">Schedule visit</button> }
              <button class="btn btn-danger" type="button" (click)="apps.reject(a.id)">Reject</button>
            </div>
          }
          @if (a.status === 'approved') {
            <div style="background: #f2faf8; border: 1px solid #bfe8dd; border-radius: 10px; padding: 12px; font-size: 13px; line-height: 1.6; color: var(--brand-ink)">
              Tenant account created · login link sent on WhatsApp · agreement draft v1 generated · first bill scheduled for the 1st of next month.
            </div>
          }
        </article>
      }
    </section>
  `,
  styles: `.full-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(420px, 1fr)); gap: 16px; align-items: start; width: 100%; }
    @media (max-width: 520px) { .full-grid { grid-template-columns: 1fr; } }`,
})
export class OwnerApplicationsComponent {
  readonly apps = inject(ApplicationService);
  readonly units = inject(UnitService);
}
