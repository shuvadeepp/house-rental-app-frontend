import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApplicationService } from '../../core/application.service';
import { UnitService } from '../../core/unit.service';

@Component({
  selector: 'app-apply',
  imports: [FormsModule, RouterLink, DecimalPipe],
  template: `
    <div class="container wrap">
      <section class="card form-card stack gap-24">
        <div class="stack gap-8">
          <h1 style="font-size: 30px; font-weight: 700; letter-spacing: -0.01em">Rental application</h1>
          <p class="lead">Takes about 5 minutes. You pay a 2-month advance with your application, and get a WhatsApp confirmation as soon as you submit.</p>
        </div>

        @if (!sentId()) {
          <form class="stack gap-24" (ngSubmit)="submit()" #f="ngForm">
            <fieldset class="stack gap-12">
              <legend class="h3" style="margin-bottom: 8px">Which unit?</legend>
              <div class="grid-auto-sm" style="grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))">
                @for (u of units.units(); track u.id) {
                  <label class="radio-card" [class.sel]="model.unitId === u.id" [class.dis]="u.status !== 'available'">
                    <input type="radio" name="unit" [value]="u.id" [(ngModel)]="model.unitId" [disabled]="u.status !== 'available'" />
                    <span class="stack" style="gap: 2px">
                      <strong style="font-size: 15px">{{ u.name }}</strong>
                      <span class="small">₹{{ u.monthlyRent | number }} / month · {{ u.status === 'available' ? 'Available' : 'Occupied' }}</span>
                    </span>
                  </label>
                }
              </div>
            </fieldset>

            <fieldset class="stack gap-12">
              <legend class="h3" style="margin-bottom: 8px">Your details</legend>
              <div class="grid-auto-sm" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px">
                <div class="field"><label class="label" for="name">Full name</label>
                  <input id="name" class="input" name="name" [(ngModel)]="model.applicantName" placeholder="As on your ID" required /></div>
                <div class="field"><label class="label" for="phone">WhatsApp number</label>
                  <div class="row gap-8" style="flex-wrap: nowrap">
                    <input id="phone" class="input" name="phone" [(ngModel)]="model.phone" placeholder="+91" type="tel" required />
                    <button type="button" class="btn btn-sm" style="color: var(--brand); border-color: var(--brand)" (click)="otpSent.set(true)">
                      {{ otpSent() ? 'OTP sent' : 'Send OTP' }}
                    </button>
                  </div></div>
                <div class="field"><label class="label" for="occ">Occupation &amp; employer</label>
                  <input id="occ" class="input" name="occ" [(ngModel)]="model.occupation" placeholder="e.g. Software engineer, Infosys" /></div>
                <div class="field"><label class="label" for="movein">Preferred move-in date</label>
                  <input id="movein" class="input" name="movein" type="date" [(ngModel)]="model.moveIn" /></div>
                <div class="field"><label class="label" for="stay">Expected stay</label>
                  <select id="stay" class="input" name="stay" [(ngModel)]="model.expectedStay">
                    <option>11 months</option><option>2 years</option><option>3 years or more</option>
                  </select></div>
                <div class="field"><label class="label" for="members">People who will live here</label>
                  <input id="members" class="input" name="members" type="number" min="1" [(ngModel)]="model.familyMembers" /></div>
              </div>
            </fieldset>

            <fieldset class="stack gap-12">
              <legend class="h3" style="margin-bottom: 8px">Photo and documents</legend>
              <div class="grid-auto-sm" style="grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px">
                <div class="drop row gap-12" style="flex-wrap: nowrap">
                  <div class="avatar">
                    @if (photoUrl()) { <img [src]="photoUrl()" alt="Your photo preview" /> }
                    @else {
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6b7472" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>
                    }
                  </div>
                  <div class="stack gap-8" style="min-width: 0">
                    <strong style="font-size: 14px">Passport-size photo</strong>
                    <span class="tiny" style="font-size: 13px">Plain background · JPG or PNG</span>
                    <div class="row gap-8">
                      <label class="btn btn-sm file-btn" style="color: var(--brand); border-color: var(--brand)">
                        Take photo
                        <input type="file" accept="image/*" capture="user" (change)="onPhoto($event)" />
                      </label>
                      <label class="btn btn-sm file-btn">
                        Upload image
                        <input type="file" accept="image/*" (change)="onPhoto($event)" />
                      </label>
                    </div>
                  </div>
                </div>
                <label class="drop stack" style="gap: 4px; cursor: pointer">
                  <strong style="font-size: 14px">Aadhaar card</strong>
                  <span class="tiny" style="font-size: 13px">Front and back · JPG or PDF</span>
                  <input type="file" style="font-size: 13px; margin-top: 6px" (change)="aadhaarName.set($any($event.target).files?.[0]?.name ?? '')" />
                  @if (aadhaarName()) { <span class="chip chip-ok" style="align-self: flex-start">{{ aadhaarName() }}</span> }
                </label>
              </div>
              <span class="tiny">Documents are stored privately and visible only to the owner.</span>
            </fieldset>

            <div class="field"><label class="label" for="msg">Anything the owner should know</label>
              <textarea id="msg" class="input" name="msg" rows="3" placeholder="Work hours, vehicle, special requirements…"></textarea></div>

            <label class="row gap-8 small" style="align-items: flex-start; flex-wrap: nowrap; line-height: 1.5">
              <input type="checkbox" name="agree" [(ngModel)]="agree" style="margin-top: 3px; accent-color: var(--brand)" />
              <span>I have read the <a routerLink="/rules">house rules &amp; regulations</a> and agree to be contacted on WhatsApp about this application.</span>
            </label>

            <div class="row gap-12">
              <button class="btn btn-primary" style="min-height: 48px; padding: 0 28px" type="submit" [disabled]="!agree">
                Pay advance &amp; submit
              </button>
              <a class="btn" style="border: 0; background: none" routerLink="/">Cancel</a>
            </div>
          </form>
        } @else {
          <div class="stack gap-16" style="align-items: flex-start; padding: 8px 0 24px">
            <div class="tick">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0e6b5e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>
            </div>
            <h2 style="font-size: 26px; font-weight: 700">Application received — #{{ sentId() }}</h2>
            <p class="lead" style="line-height: 1.6; max-width: 560px">A WhatsApp confirmation has been sent to your number and the owner has been notified. Your 2-month advance of ₹{{ advance() | number }} is recorded against this application.</p>
            <div class="card-sm stack gap-8" style="background: var(--bg); width: 100%; max-width: 520px">
              <span class="tiny" style="font-weight: 600; text-transform: uppercase; letter-spacing: .04em">WhatsApp preview</span>
              <div style="background: #fff; border: 1px solid var(--line); border-radius: 10px; padding: 12px 14px; font-size: 14px; line-height: 1.5">
                Hi! We received your application <strong>#{{ sentId() }}</strong> for <strong>{{ unitName() }}</strong>. The owner will contact you within 2 days to schedule a visit.
              </div>
            </div>
            <div class="row gap-12">
              <a class="btn btn-primary" style="min-height: 48px" routerLink="/owner/applications">See it in the owner panel →</a>
              <a class="btn" style="border: 0; background: none" routerLink="/">Back to home</a>
            </div>
          </div>
        }
      </section>

      <aside class="stack gap-16 side">
        <div class="card" style="padding: 0; overflow: hidden">
          <div class="photo-ph" style="height: 150px; border-radius: 0">{{ selected()?.name }} — photo</div>
          <div class="stack gap-12" style="padding: 18px">
            <strong style="font-size: 17px">{{ selected()?.name }}</strong>
            <div class="row between small"><span>Monthly rent</span><strong style="color: var(--ink)">₹{{ selected()?.monthlyRent | number }}</strong></div>
            <div class="row between small"><span>Security deposit</span><strong style="color: var(--ink)">₹{{ selected()?.securityDeposit | number }}</strong></div>
            <div class="row between small"><span>Maintenance</span><strong style="color: var(--ink)">₹{{ selected()?.maintenance | number }} / month</strong></div>
            <div class="row between small" style="padding-top: 10px; border-top: 1px solid var(--line)"><span>Advance to pay (2 months)</span><strong style="color: var(--brand)">₹{{ advance() | number }}</strong></div>
          </div>
        </div>
        <div class="card stack gap-8">
          <strong style="font-size: 15px">What happens next</strong>
          <ol class="small" style="margin: 0; padding-left: 18px; line-height: 1.6">
            <li>Instant WhatsApp confirmation to you and the owner</li>
            <li>Owner schedules a visit (you get date &amp; time)</li>
            <li>On approval you receive your login and the agreement</li>
            <li>Move in; rent is billed monthly from then on</li>
          </ol>
        </div>
      </aside>
    </div>
  `,
  styles: `
    .wrap { padding-top: 40px; padding-bottom: 56px; display: flex; flex-wrap: wrap; gap: 32px; align-items: flex-start; }
    .form-card { flex: 999 1 560px; min-width: 0; padding: 32px; }
    .side { flex: 1 1 300px; }
    fieldset { border: 0; padding: 0; margin: 0; }
    .radio-card { display: flex; gap: 12px; align-items: flex-start; padding: 14px; border: 1px solid var(--line); border-radius: 12px; cursor: pointer; }
    .radio-card input { margin-top: 3px; accent-color: var(--brand); }
    .radio-card.sel { border: 2px solid var(--brand); background: #f2faf8; padding: 13px; }
    .radio-card.dis { color: var(--faint); cursor: not-allowed; }
    .drop { padding: 16px; border: 1px dashed #9aa5a1; border-radius: 12px; background: #fafbfa; }
    .avatar { width: 72px; height: 90px; flex-shrink: 0; border-radius: 8px; background: var(--line); border: 1px solid var(--line-strong); display: flex; align-items: center; justify-content: center; overflow: hidden; }
    .avatar img { width: 100%; height: 100%; object-fit: cover; }
    .file-btn { position: relative; cursor: pointer; }
    .file-btn input { position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; }
    .tick { width: 56px; height: 56px; border-radius: 50%; background: var(--brand-tint); display: flex; align-items: center; justify-content: center; }
  `,
})
export class ApplyComponent {
  readonly units = inject(UnitService);
  private readonly apps = inject(ApplicationService);
  private readonly route = inject(ActivatedRoute);

  readonly sentId = signal('');
  readonly otpSent = signal(false);
  readonly photoUrl = signal('');
  readonly aadhaarName = signal('');
  agree = false;

  model = {
    unitId: Number(this.route.snapshot.queryParamMap.get('unit')) || 1,
    applicantName: '', phone: '', occupation: '', familyMembers: 3, moveIn: '', expectedStay: '11 months',
  };

  selected() { return this.units.byId(this.model.unitId); }
  advance() { return (this.selected()?.monthlyRent ?? 0) * 2; }
  unitName() { return this.selected()?.name ?? ''; }

  onPhoto(ev: Event): void {
    const file = (ev.target as HTMLInputElement).files?.[0];
    if (file) this.photoUrl.set(URL.createObjectURL(file));
  }

  submit(): void {
    this.sentId.set(this.apps.submit(this.model));
    window.scrollTo({ top: 0 });
  }
}
