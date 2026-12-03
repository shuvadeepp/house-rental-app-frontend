import { Component, inject } from '@angular/core';
import { TenancyService } from '../../core/tenancy.service';

@Component({
  selector: 'app-tenant-agreement',
  imports: [],
  template: `
    <div class="stack gap-4">
      <h1 class="h1">Agreement &amp; rules</h1>
      <p class="small">Always the version currently in force. If the owner updates either, you get a WhatsApp notice.</p>
    </div>
    <section class="grid-2" style="align-items: flex-start">
      <div class="card stack gap-12">
        <div class="row between gap-8">
          <h2 class="h2">Rental agreement</h2>
          <span class="chip chip-ok">Current · v{{ t().agreementVersion }}</span>
        </div>
        <pre class="doc">{{ template() }}</pre>
        <div class="row gap-8">
          <button class="btn btn-primary" type="button" (click)="print()">Download PDF</button>
          <span class="tiny">Accepted {{ t().startDate }} · valid till {{ t().agreementEnds }}</span>
        </div>
      </div>
      <div class="card stack gap-12">
        <h2 class="h2">House rules &amp; regulations</h2>
        <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px; line-height: 1.6; font-size: 14px; color: var(--muted)">
          @for (r of rules().items; track $index) { <li>{{ r }}</li> }
        </ul>
        <span class="tiny">Version {{ rules().version }} · updated {{ rules().updatedOn }}</span>
      </div>
    </section>
  `,
  styles: `
    .doc { white-space: pre-wrap; font-family: inherit; font-size: 13px; line-height: 1.7; color: var(--muted); border: 1px solid var(--line); border-radius: 12px; padding: 16px; background: #fafbfa; margin: 0; }
  `,
})
export class TenantAgreementComponent {
  private readonly tenancy = inject(TenancyService);
  readonly t = this.tenancy.tenancy;
  readonly rules = this.tenancy.rules;

  template(): string {
    const t = this.t();
    return this.tenancy
      .agreementTemplate()
      .replaceAll('[start_date]', t.startDate)
      .replaceAll('[tenant_name]', t.tenantName)
      .replaceAll('[unit]', 'Unit ' + t.unitCode)
      .replaceAll('[rent]', String(t.rent))
      .replaceAll('[due_day]', '5th')
      .replaceAll('[deposit]', String(t.advancePaid));
  }

  /** Real PDF generation comes with the backend; for now use the browser's print dialog. */
  print(): void {
    window.print();
  }
}
