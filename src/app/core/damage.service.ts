import { Injectable, computed, signal } from '@angular/core';
import { CostBearer, DamageRequest, Severity } from './models';

export const DAMAGE_CATEGORIES = [
  'Plumbing', 'Wash basin broken', 'Electrical', 'Wall / paint', 'Door / window', 'Appliance', 'Other',
];

@Injectable({ providedIn: 'root' })
export class DamageService {
  readonly requests = signal<DamageRequest[]>([
    {
      id: 'DMG-032', unitCode: '3B', tenantName: 'Rakesh Das', title: 'Bedroom wall seepage', category: 'Wall / paint',
      description: 'Paint peeling near the window after rain.', reportedOn: '14 Nov', status: 'submitted',
      timeline: [{ label: 'Submitted', detail: '14 Nov · 3 photos attached', done: true }],
    },
    {
      id: 'DMG-031', unitCode: '3A', tenantName: 'Priya Mohanty', title: 'Kitchen tap leaking', category: 'Plumbing',
      description: 'The kitchen tap drips constantly.', reportedOn: '12 Nov', status: 'in_progress',
      severity: 'minor', costBearer: 'owner', amount: 0, ownerNote: "Normal wear, I'll send the plumber Saturday.",
      timeline: [
        { label: 'Submitted', detail: '12 Nov, 9:14 pm · 2 photos attached', done: true },
        { label: 'Under review', detail: '13 Nov · owner asked for a close-up photo', done: true },
        { label: 'Approved · Minor · owner bears cost', detail: "13 Nov · \"Normal wear, I'll send the plumber Saturday.\"", done: true },
        { label: 'In progress', detail: 'Plumber visit Sat 11 am', done: false },
      ],
    },
  ]);

  readonly openCount = computed(() => this.requests().filter((r) => r.status === 'submitted' || r.status === 'under_review').length);
  readonly tenantRequests = computed(() => this.requests().filter((r) => r.unitCode === '3A'));

  submit(category: string, description: string, unitCode = '3A', tenantName = 'Priya Mohanty'): void {
    const id = `DMG-0${33 + this.requests().length - 2}`;
    this.requests.update((list) => [
      {
        id, unitCode, tenantName, title: category, category, description: description || 'No description added.',
        reportedOn: 'Today', status: 'submitted',
        timeline: [{ label: 'Submitted', detail: 'Today · sent to owner', done: true }],
      },
      ...list,
    ]);
  }

  decide(id: string, severity: Severity, bearer: CostBearer, amount: number, note: string, approve: boolean): void {
    this.requests.update((list) =>
      list.map((r) =>
        r.id !== id
          ? r
          : {
              ...r,
              status: approve ? 'approved' : 'rejected',
              severity, costBearer: bearer, amount, ownerNote: note,
              timeline: [
                ...r.timeline,
                {
                  label: approve ? `Approved · ${severity === 'major' ? 'Major' : 'Minor'} · ${bearer} bears cost` : 'Rejected',
                  detail: `Today · "${note}"`, done: true,
                },
              ],
            },
      ),
    );
  }
}
