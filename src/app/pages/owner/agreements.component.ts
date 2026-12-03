import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TenancyService } from '../../core/tenancy.service';

@Component({
  selector: 'app-owner-agreements',
  imports: [FormsModule],
  template: `
    <div class="stack gap-4">
      <h1 class="h1">Agreements &amp; rules</h1>
      <p class="small">Edit once. Tenants always see the version in force and can download it.</p>
    </div>
    <section class="grid-2" style="align-items: flex-start">
      <div class="card stack gap-12">
        <h2 class="h2">Agreement template</h2>
        <p class="small" style="line-height: 1.5">Placeholders fill in automatically: [tenant_name] [unit] [rent] [deposit] [start_date] [due_day].</p>
        <textarea class="input" rows="10" aria-label="Agreement template" [(ngModel)]="agreement" style="font-family: ui-monospace, Menlo, monospace; font-size: 13px; line-height: 1.6"></textarea>
        <div class="row gap-8">
          <button class="btn btn-primary" type="button" (click)="saveAgreement()">Save new version</button>
          @if (savedA()) { <span class="chip chip-ok">Saved · tenants notified</span> }
        </div>
      </div>

      <div class="card stack gap-12">
        <div class="row between"><h2 class="h2">House rules</h2><span class="tiny">Published v{{ tenancy.rules().version }} · {{ tenancy.rules().updatedOn }}</span></div>
        <div class="stack gap-8">
          @for (r of rules; track $index) {
            <div class="row gap-8" style="flex-wrap: nowrap">
              <input class="input" [attr.aria-label]="'Rule ' + ($index + 1)" [(ngModel)]="rules[$index]" />
              <button class="btn btn-sm btn-danger" type="button" (click)="remove($index)" aria-label="Remove rule">Remove</button>
            </div>
          }
        </div>
        <div class="row gap-8">
          <button class="btn" type="button" (click)="rules.push('')">Add rule</button>
          <button class="btn btn-primary" type="button" (click)="saveRules()">Publish new version</button>
          @if (savedR()) { <span class="chip chip-ok">Published · tenants notified</span> }
        </div>
      </div>
    </section>
  `,
})
export class OwnerAgreementsComponent {
  readonly tenancy = inject(TenancyService);
  agreement = this.tenancy.agreementTemplate();
  rules = [...this.tenancy.rules().items];
  readonly savedA = signal(false);
  readonly savedR = signal(false);

  remove(i: number): void { this.rules.splice(i, 1); }

  saveAgreement(): void {
    this.tenancy.saveAgreement(this.agreement);
    this.savedA.set(true);
  }

  saveRules(): void {
    this.tenancy.saveRules(this.rules.filter((r) => r.trim()));
    this.savedR.set(true);
  }
}
