import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { BillService } from '../../core/bill.service';

@Component({
  selector: 'app-tenant-rent',
  imports: [DecimalPipe],
  template: `
    <div class="stack gap-4">
      <h1 class="h1">Rent &amp; payments</h1>
      <p class="small">All your bills and receipts for Unit 3A.</p>
    </div>
    <section class="card stack gap-12">
      <div class="scroll-x">
        <table class="min-w">
          <thead><tr><th>Month</th><th>Amount</th><th>Due</th><th>Paid on</th><th>Method</th><th>Status</th><th>Receipt</th></tr></thead>
          <tbody>
            @for (b of bills.tenantBills(); track b.id) {
              <tr>
                <td>{{ b.month }}</td>
                <td>₹{{ bills.total(b) | number }}</td>
                <td>{{ b.dueDate }}</td>
                <td>{{ b.paidOn ?? '—' }}</td>
                <td>{{ b.method ?? '—' }}</td>
                <td>
                  <span class="chip" [class.chip-ok]="b.status === 'paid'" [class.chip-warn]="b.status === 'pending'">
                    {{ b.status === 'paid' ? 'Paid' : 'Pending' }}
                  </span>
                </td>
                <td>
                  @if (b.status === 'paid') { <a href="javascript:void(0)">PDF</a> }
                  @else { <button class="btn btn-sm btn-primary" type="button" (click)="bills.markPaid(b.id)">Pay now</button> }
                </td>
              </tr>
              @if (b.note) { <tr><td colspan="7" class="tiny" style="padding-top: 0">{{ b.note }}</td></tr> }
            }
          </tbody>
        </table>
      </div>
    </section>
  `,
})
export class TenantRentComponent {
  readonly bills = inject(BillService);
}
