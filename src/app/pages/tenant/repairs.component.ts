import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DAMAGE_CATEGORIES, DamageService } from '../../core/damage.service';

@Component({
  selector: 'app-tenant-repairs',
  imports: [FormsModule],
  template: `
    <div class="stack gap-4">
      <h1 class="h1">Repairs &amp; damage</h1>
      <p class="small">Report a problem with photos. The owner reviews it, marks it major or minor and decides who bears the cost.</p>
    </div>

    <section class="grid-2" style="align-items: flex-start">
      <form class="card stack gap-12" (ngSubmit)="send()">
        <h2 class="h2">Report a repair or damage</h2>
        <div class="field"><label class="label" for="cat">Category</label>
          <select id="cat" class="input" name="cat" [(ngModel)]="category">
            @for (c of categories; track c) { <option>{{ c }}</option> }
          </select></div>
        <div class="field"><label class="label" for="desc">What happened?</label>
          <textarea id="desc" class="input" name="desc" rows="3" [(ngModel)]="description" placeholder="Describe the problem and when you noticed it"></textarea></div>
        <label class="stack" style="gap: 4px; padding: 14px; border: 1px dashed #9aa5a1; border-radius: 12px; background: #fafbfa; cursor: pointer">
          <strong style="font-size: 14px">Attach photos</strong>
          <span class="tiny">Up to 5 photos · you can also open the camera on your phone</span>
          <input type="file" accept="image/*" multiple capture="environment" style="font-size: 13px; margin-top: 6px" (change)="photos.set($any($event.target).files?.length ?? 0)" />
          @if (photos() > 0) { <span class="chip chip-ok" style="align-self: flex-start">{{ photos() }} photo(s) selected</span> }
        </label>
        <button class="btn btn-primary" style="align-self: flex-start" type="submit">Send to owner</button>
        @if (sent()) { <span class="chip chip-ok" style="align-self: flex-start">Sent — the owner has been notified on WhatsApp</span> }
      </form>

      <div class="stack gap-16">
        @for (r of damage.tenantRequests(); track r.id) {
          <div class="card stack gap-12">
            <div class="row between gap-8">
              <h2 class="h2">#{{ r.id }} — {{ r.title }}</h2>
              <span class="chip" [class.chip-ok]="r.status === 'approved' || r.status === 'in_progress' || r.status === 'resolved'" [class.chip-warn]="r.status === 'submitted' || r.status === 'under_review'" [class.chip-bad]="r.status === 'rejected'">{{ label(r.status) }}</span>
            </div>
            <ol class="timeline">
              @for (s of r.timeline; track $index) {
                <li [class.todo]="!s.done">
                  <div class="stack" style="gap: 2px">
                    <strong style="font-size: 14px" [style.color]="s.done ? '' : 'var(--faint)'">{{ s.label }}</strong>
                    <span class="small">{{ s.detail }}</span>
                  </div>
                </li>
              }
            </ol>
            @if (r.severity) {
              <div class="row gap-8">
                <span class="chip chip-ok">Your cost: ₹{{ r.costBearer === 'owner' ? 0 : r.amount }}</span>
                <span class="chip">{{ r.severity === 'major' ? 'Major' : 'Minor' }}</span>
              </div>
            }
          </div>
        }
      </div>
    </section>
  `,
})
export class TenantRepairsComponent {
  readonly damage = inject(DamageService);
  readonly categories = DAMAGE_CATEGORIES;
  readonly photos = signal(0);
  readonly sent = signal(false);
  category = DAMAGE_CATEGORIES[0];
  description = '';

  label(s: string): string {
    return s.replace('_', ' ').replace(/^./, (c) => c.toUpperCase());
  }

  send(): void {
    this.damage.submit(this.category, this.description);
    this.description = '';
    this.photos.set(0);
    this.sent.set(true);
  }
}
