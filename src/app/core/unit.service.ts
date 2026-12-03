import { Injectable, computed, signal } from '@angular/core';
import { Unit } from './models';

/**
 * Mock data service. When the Laravel API is ready, keep the same public
 * members (units, available, toggleListed...) and fill `units` from HttpClient.
 */
@Injectable({ providedIn: 'root' })
export class UnitService {
  readonly units = signal<Unit[]>([
    {
      id: 1, floor: '4th floor', code: 'Unit 4', name: '4th floor — Unit 4',
      description: '2 BHK, open terrace access, east-facing balcony, modular kitchen.',
      areaSqft: 1050, monthlyRent: 14000, securityDeposit: 28000, maintenance: 500,
      status: 'available', isListed: true, photoCount: 6,
    },
    {
      id: 2, floor: '3rd floor', code: 'Unit 3A', name: '3rd floor — Unit 3A',
      description: '2 BHK, front side, separate entrance from the main stairs.',
      areaSqft: 720, monthlyRent: 11000, securityDeposit: 22000, maintenance: 500,
      status: 'occupied', isListed: false, tenantName: 'Priya Mohanty', agreementEnds: '2027-02-28', photoCount: 4,
    },
    {
      id: 3, floor: '3rd floor', code: 'Unit 3B', name: '3rd floor — Unit 3B',
      description: '2 BHK, back side, quieter, overlooks the garden.',
      areaSqft: 680, monthlyRent: 10500, securityDeposit: 21000, maintenance: 500,
      status: 'occupied', isListed: false, tenantName: 'Rakesh & Sunita Das', agreementEnds: '2027-07-31', photoCount: 4,
    },
  ]);

  readonly availableCount = computed(() => this.units().filter((u) => u.status === 'available' && u.isListed).length);

  byId(id: number): Unit | undefined {
    return this.units().find((u) => u.id === id);
  }

  toggleListed(id: number): void {
    this.units.update((list) => list.map((u) => (u.id === id ? { ...u, isListed: !u.isListed } : u)));
  }

  updateRent(id: number, rent: number): void {
    this.units.update((list) => list.map((u) => (u.id === id ? { ...u, monthlyRent: rent } : u)));
  }
}
