import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CostBearer, Severity } from '../../core/models';
import { DamageService } from '../../core/damage.service';

@Component({
  selector: 'app-owner-damage',
  imports: [FormsModule],
  template: `
    <div class="stack gap-4">
      <h1 class="h1">Damage requests</h1>
      <p class="small">Decide if it is major or minor, who pays, and how much. The tenant sees your decision and note.</p>
    </div>
    <section class="full-grid">
      @for (r of damage.requests(); track r.id) {
        <article class="card stack gap-12">
          <div class="row between gap-8" style="align-items: flex-start">
            <div class="stack gap-4">
              <strong style="font-size: 16px">#{{ r.id }} · Unit {{ r.unitCode }} · {{ r.title }}</strong>
              <span class="small">Reported by {{ r.tenantName }} · {{ r.reportedOn }} · "{{ r.description }}"</span>
            </div>
            <span class="chip" [class.chip-warn]="r.status === 'submitted'" [class.chip-ok]="r.status === 'approved' || r.status === 'in_progress'" [class.chip-bad]="r.status === 'rejected'">{{ r.status.replace('_', ' ') }}</span>
          </div>
          <div class="grid-photos">
            <div class="photo-ph" style="height: 80px; font-size: 11px; background: #dce2ea; color: #45505e">Photo 1</div>
            <div class="photo-ph" style="height: 80px; font-size: 11px; background: #e6e0d4; color: #5a5244">Photo 2</div>
            <div class="photo-ph" style="height: 80px; font-size: 11px">Photo 3</div>
          </div>

          @if (r.status === 'submitted' || r.status === 'under_review') {
            <div class="grid-auto-sm" style="grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px">
              <div class="field"><span class="label">Severity</span>
                <div class="row gap-8" style="flex-wrap: nowrap">
                  <label class="seg" [class.on]="form.severity === 'major'"><input type="radio" [name]="'sev' + r.id" value="major" [(ngModel)]="form.severity" />Major</label>
                  <label class="seg" [class.on]="form.severity === 'minor'"><input type="radio" [name]="'sev' + r.id" value="minor" [(ngModel)]="form.severity" />Minor</label>
                </div></div>
              <div class="field"><label class="label" [attr.for]="'b' + r.id">Cost borne by</label>
                <select class="input" [id]="'b' + r.id" [(ngModel)]="form.bearer">
                  <option value="owner">Owner</option><option value="tenant">Tenant</option><option value="split">Split 50 / 50</option>
                </select></div>
              <div class="field"><label class="label" [attr.for]="'a' + r.id">Estimated amount (₹)</label>
                <input class="input" type="number" [id]="'a' + r.id" [(ngModel)]="form.amount" /></div>
            </div>
            <div class="field"><label class="label" [attr.for]="'n' + r.id">Note to tenant</label>
              <textarea class="input" [id]="'n' + r.id" rows="2" [(ngModel)]="form.note"></textarea></div>
            <div class="row gap-8">
              <button class="btn btn-primary" type="button" (click)="decide(r.id, true)">Approve &amp; notify tenant</button>
              <button class="btn" type="button">Ask for more photos</button>
              <button class="btn btn-danger" type="button" (click)="decide(r.id, false)">Reject</button>
            </div>
          } @else {
            <div class="row gap-8">
              @if (r.severity) { <span class="chip">{{ r.severity === 'major' ? 'Major' : 'Minor' }}</span> }
              @if (r.costBearer) { <span class="chip">{{ r.costBearer }} bears cost · ₹{{ r.amount }}</span> }
            </div>
            @if (r.ownerNote) { <p class="small">Your note: "{{ r.ownerNote }}"</p> }
          }
        </article>
      }
    </section>
  `,
  styles: `
    .full-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(480px, 1fr)); gap: 16px; align-items: start; width: 100%; }
    @media (max-width: 560px) { .full-grid { grid-template-columns: 1fr; } }
    .grid-photos { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
    .seg { flex: 1; display: flex; justify-content: center; align-items: center; gap: 6px; min-height: 44px; border: 1px solid var(--line-strong); border-radius: 10px; font-size: 14px; cursor: pointer; }
    .seg.on { border: 2px solid var(--brand); background: #f2faf8; font-weight: 600; }
    .seg input { accent-color: var(--brand); }
  `,
})
export class OwnerDamageComponent {
  readonly damage = inject(DamageService);
  form: { severity: Severity; bearer: CostBearer; amount: number; note: string } = {
    severity: 'minor', bearer: 'owner', amount: 0, note: '',
  };

  decide(id: string, approve: boolean): void {
    this.damage.decide(id, this.form.severity, this.form.bearer, this.form.amount, this.form.note || (approve ? 'Approved.' : 'Not approved.'), approve);
  }
}
