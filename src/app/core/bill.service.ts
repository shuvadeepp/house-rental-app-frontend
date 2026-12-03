import { Injectable, computed, signal } from '@angular/core';
import { Bill } from './models';

@Injectable({ providedIn: 'root' })
export class BillService {
  readonly bills = signal<Bill[]>([
    { id: 'BILL-2611-3A', unitCode: '3A', tenantName: 'Priya Mohanty', month: 'November 2026', rent: 11000, maintenance: 500, extras: 0, dueDate: '5 Nov 2026', status: 'pending' },
    { id: 'BILL-2611-3B', unitCode: '3B', tenantName: 'Rakesh Das', month: 'November 2026', rent: 10500, maintenance: 500, extras: 0, dueDate: '5 Nov 2026', paidOn: '2 Nov 2026', method: 'UPI', status: 'paid' },
    { id: 'BILL-2610-3A', unitCode: '3A', tenantName: 'Priya Mohanty', month: 'October 2026', rent: 11000, maintenance: 500, extras: 0, dueDate: '5 Oct 2026', paidOn: '3 Oct 2026', method: 'UPI', status: 'paid' },
    { id: 'BILL-2609-3A', unitCode: '3A', tenantName: 'Priya Mohanty', month: 'September 2026', rent: 11000, maintenance: 500, extras: 0, dueDate: '5 Sep 2026', paidOn: '4 Sep 2026', method: 'UPI', status: 'paid' },
    { id: 'BILL-2608-3A', unitCode: '3A', tenantName: 'Priya Mohanty', month: 'August 2026', rent: 11000, maintenance: 500, extras: 800, dueDate: '5 Aug 2026', paidOn: '2 Aug 2026', method: 'Bank transfer', status: 'paid', note: 'Includes ₹800 door-lock replacement (damage request DMG-027, tenant share).' },
    { id: 'BILL-2607-3A', unitCode: '3A', tenantName: 'Priya Mohanty', month: 'July 2026', rent: 11000, maintenance: 500, extras: 0, dueDate: '5 Jul 2026', paidOn: '5 Jul 2026', method: 'UPI', status: 'paid' },
  ]);

  /** Bills for the logged-in demo tenant (Unit 3A). */
  readonly tenantBills = computed(() => this.bills().filter((b) => b.unitCode === '3A'));
  readonly currentTenantBill = computed(() => this.tenantBills()[0]);
  readonly thisMonthBills = computed(() => this.bills().filter((b) => b.month === 'November 2026'));

  readonly expected = computed(() => this.thisMonthBills().reduce((s, b) => s + this.total(b), 0));
  readonly collected = computed(() => this.thisMonthBills().filter((b) => b.status === 'paid').reduce((s, b) => s + this.total(b), 0));
  readonly pending = computed(() => this.expected() - this.collected());

  total(b: Bill): number {
    return b.rent + b.maintenance + b.extras;
  }

  markPaid(id: string, method = 'UPI'): void {
    this.bills.update((list) => list.map((b) => (b.id === id ? { ...b, status: 'paid', paidOn: 'Today', method } : b)));
  }
}
