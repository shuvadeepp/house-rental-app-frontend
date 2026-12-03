import { Injectable, computed, signal } from '@angular/core';
import { RulesPage, Tenancy } from './models';

@Injectable({ providedIn: 'root' })
export class TenancyService {
  /** The logged-in demo tenant (Unit 3A). Replace with the API's /me/tenancy. */
  readonly tenancy = signal<Tenancy>({
    unitCode: '3A', tenantName: 'Priya Mohanty', startDate: '1 Mar 2025', rent: 11000, maintenance: 500,
    advancePaid: 22000, advancePaidOn: '1 Mar 2025', agreementVersion: 2, agreementEnds: '28 Feb 2027',
  });

  readonly hasNotice = computed(() => !!this.tenancy().noticeDate);

  readonly rules = signal<RulesPage>({
    version: 4, updatedOn: '2 Oct 2026',
    items: [
      'Rent is due by the 5th; a late fee of ₹100/day applies after the 10th.',
      'Quiet hours 10 pm – 7 am. Inform the owner about overnight guests.',
      'No subletting or commercial use of the unit.',
      'Report leaks, electrical faults or damage within 24 hours through the portal.',
      'Keep stairs and the terrace clear; waste in the bins provided by 8 am.',
    ],
  });

  readonly agreementTemplate = signal(
    'This agreement is made on [start_date] between Shuvadeep (Owner) and [tenant_name] (Tenant) for [unit].\n' +
      '1. Monthly rent ₹[rent] payable on or before the [due_day] of each month.\n' +
      '2. Security deposit ₹[deposit], refundable at vacating after deductions for damages beyond normal wear.\n' +
      '3. Term: 11 months from [start_date], renewable by mutual consent.\n' +
      '4. Either party must give 2 months\' written notice (through the portal) before vacating.',
  );

  /** Tenant presses "I want to leave": move-out is auto-set to notice date + 2 months. */
  giveNotice(): void {
    const today = new Date();
    const out = new Date(today);
    out.setMonth(out.getMonth() + 2);
    this.tenancy.update((t) => ({ ...t, noticeDate: this.fmt(today), moveOutDate: this.fmt(out) }));
  }

  /** Owner override (urgent cases). */
  setMoveOut(date: string): void {
    this.tenancy.update((t) => ({ ...t, moveOutDate: date }));
  }

  saveRules(items: string[]): void {
    this.rules.update((r) => ({ version: r.version + 1, updatedOn: this.fmt(new Date()), items }));
  }

  saveAgreement(text: string): void {
    this.agreementTemplate.set(text);
  }

  private fmt(d: Date): string {
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }
}
