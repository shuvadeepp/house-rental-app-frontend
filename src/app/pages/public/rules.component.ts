import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TenancyService } from '../../core/tenancy.service';

@Component({
  selector: 'app-public-rules',
  imports: [RouterLink],
  template: `
    <div class="container stack gap-24" style="padding-top: 40px; padding-bottom: 56px; max-width: 800px">
      <div class="stack gap-8">
        <h1 style="font-size: 30px; font-weight: 700; letter-spacing: -0.01em">House rules &amp; regulations</h1>
        <p class="small">Version {{ rules().version }} · last updated {{ rules().updatedOn }}</p>
      </div>
      <div class="card stack gap-16">
        <ol style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 10px; line-height: 1.6; font-size: 15px">
          @for (r of rules().items; track $index) { <li>{{ r }}</li> }
        </ol>
        <div class="stack gap-4" style="border-top: 1px solid var(--line); padding-top: 14px">
          <strong style="font-size: 14px">Advance &amp; leaving</strong>
          <p class="small" style="line-height: 1.6">New tenants pay a 2-month advance with their application. When you want to leave, press "I want to leave" in your portal — the move-out date is set 2 months from that day. For an urgent case, talk to the owner, who can change the date.</p>
        </div>
      </div>
      <a class="btn btn-primary" style="align-self: flex-start" routerLink="/apply">Apply now</a>
    </div>
  `,
})
export class PublicRulesComponent {
  readonly rules = inject(TenancyService).rules;
}
