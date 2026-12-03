import { Injectable, computed, signal } from '@angular/core';
import { Application } from './models';

export interface ApplicationForm {
  unitId: number;
  applicantName: string;
  phone: string;
  occupation: string;
  familyMembers: number;
  moveIn: string;
  expectedStay: string;
}

@Injectable({ providedIn: 'root' })
export class ApplicationService {
  readonly applications = signal<Application[]>([
    {
      id: 'APP-2026-0142', unitId: 1, applicantName: 'Anil Pradhan', phone: '+91 98765 00142',
      occupation: 'Software engineer, Infosys', familyMembers: 3, moveIn: '2026-12-01', expectedStay: '2 years',
      status: 'visit_scheduled', visitAt: 'Sun 11 am', documents: ['Aadhaar', 'Photo'], submittedAgo: '2 days ago',
    },
    {
      id: 'APP-2026-0141', unitId: 1, applicantName: 'Meera Sahu', phone: '+91 98765 00141',
      occupation: 'Bank officer', familyMembers: 2, moveIn: '2026-12-15', expectedStay: '11 months',
      status: 'pending', documents: ['Aadhaar', 'Photo'], submittedAgo: '2 h ago',
    },
  ]);

  readonly pendingCount = computed(() => this.applications().filter((a) => a.status === 'pending' || a.status === 'visit_scheduled').length);

  /** Returns the new application number (shown on the confirmation screen). */
  submit(form: ApplicationForm): string {
    const next = 143 + this.applications().filter((a) => a.id > 'APP-2026-0142').length;
    const id = `APP-2026-0${next}`;
    this.applications.update((list) => [
      {
        id, unitId: form.unitId, applicantName: form.applicantName || 'New applicant', phone: form.phone,
        occupation: form.occupation, familyMembers: form.familyMembers, moveIn: form.moveIn,
        expectedStay: form.expectedStay, status: 'pending', documents: ['Aadhaar', 'Photo'], submittedAgo: 'just now',
      },
      ...list,
    ]);
    return id;
  }

  schedule(id: string, when: string): void {
    this.setStatus(id, 'visit_scheduled', when);
  }

  approve(id: string): void {
    this.setStatus(id, 'approved');
  }

  reject(id: string): void {
    this.setStatus(id, 'rejected');
  }

  private setStatus(id: string, status: Application['status'], visitAt?: string): void {
    this.applications.update((list) =>
      list.map((a) => (a.id === id ? { ...a, status, visitAt: visitAt ?? a.visitAt } : a)),
    );
  }
}
