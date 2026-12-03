import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { BillService } from '../../core/bill.service';

@Component({
  selector: 'app-owner-rent',
  imports: [DecimalPipe],
  template: `
    <div class="row between gap-12">
      <div class="stack gap-4">
        <h1 class="h1">Rent &amp; bills</h1>
        <p class="small">Bills are created automatically on the 1st; reminders go out before and after the due date.</p>
      </div>
      <button class="btn" type="button">Resend reminders</button>
    </div>
    <section class="card">
      <div class="scroll-x">
        <table class="min-w">
          <thead><tr><th>Bill</th><th>Unit · tenant</th><th>Month</th><th>Amount</th><th>Due</th><th>Status</th><th></th></tr></thead>
          <tbody>
            @for (b of bills.bills(); track b.id) {
              <tr>
                <td>#{{ b.id }}</td>
                <td>{{ b.unitCode }} · {{ b.tenantName }}</td>
                <td>{{ b.month }}</td>
                <td>₹{{ bills.total(b) | number }}</td>
                <td>{{ b.dueDate }}</td>
                <td><span class="chip" [class.chip-ok]="b.status === 'paid'" [class.chip-warn]="b.status === 'pending'">{{ b.status === 'paid' ? 'Paid · ' + b.method : 'Pending' }}</span></td>
                <td>@if (b.status === 'pending') { <button class="btn btn-sm" type="button" (click)="bills.markPaid(b.id, 'Cash')">Record cash payment</button> }</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </section>
  `,
})
export class OwnerRentComponent {
  readonly bills = inject(BillService);
}
