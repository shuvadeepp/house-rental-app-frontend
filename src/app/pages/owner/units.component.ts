import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { UnitService } from '../../core/unit.service';

@Component({
  selector: 'app-owner-units',
  imports: [DecimalPipe],
  template: `
    <div class="stack gap-4">
      <h1 class="h1">Units &amp; floors</h1>
      <p class="small">Turn "Listed" on to show a unit on the public page and let visitors apply.</p>
    </div>
    <section class="card">
      <div class="scroll-x">
        <table class="min-w">
          <thead><tr><th>Unit</th><th>Tenant</th><th>Rent</th><th>Agreement ends</th><th>Status</th><th>Listed</th><th>Photos</th></tr></thead>
          <tbody>
            @for (u of units.units(); track u.id) {
              <tr>
                <td><strong>{{ u.name }}</strong></td>
                <td [class.muted]="!u.tenantName">{{ u.tenantName ?? '— vacant' }}</td>
                <td>₹{{ u.monthlyRent | number }}</td>
                <td [class.muted]="!u.agreementEnds">{{ u.agreementEnds ?? '—' }}</td>
                <td><span class="chip" [class.chip-ok]="u.status === 'available'" [class.chip-busy]="u.status === 'occupied'">{{ u.status === 'available' ? 'Available' : 'Occupied' }}</span></td>
                <td>
                  <button type="button" class="toggle" [class.on]="u.isListed" [attr.aria-pressed]="u.isListed"
                    [attr.aria-label]="u.name + (u.isListed ? ' is listed, click to unlist' : ' is not listed, click to list')"
                    (click)="units.toggleListed(u.id)"></button>
                </td>
                <td>{{ u.photoCount }}</td>
              </tr>
            }
            <tr>
              <td><strong class="muted">Ground &amp; 1st floor</strong></td><td class="muted">Owner residence</td><td class="muted">—</td><td class="muted">—</td>
              <td><span class="chip">Not for rent</span></td><td class="muted">—</td><td class="muted">—</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `,
})
export class OwnerUnitsComponent {
  readonly units = inject(UnitService);
}
