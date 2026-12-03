import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/public-layout.component').then((m) => m.PublicLayoutComponent),
    children: [
      { path: '', title: 'Shuvadeep Residency', loadComponent: () => import('./pages/public/home.component').then((m) => m.HomeComponent) },
      { path: 'apply', title: 'Apply — Shuvadeep Residency', loadComponent: () => import('./pages/public/apply.component').then((m) => m.ApplyComponent) },
      { path: 'rules', title: 'House rules', loadComponent: () => import('./pages/public/rules.component').then((m) => m.PublicRulesComponent) },
    ],
  },
  {
    path: 'tenant',
    loadComponent: () => import('./layouts/tenant-layout.component').then((m) => m.TenantLayoutComponent),
    children: [
      { path: '', title: 'Tenant overview', loadComponent: () => import('./pages/tenant/overview.component').then((m) => m.TenantOverviewComponent) },
      { path: 'rent', title: 'Rent & payments', loadComponent: () => import('./pages/tenant/rent.component').then((m) => m.TenantRentComponent) },
      { path: 'repairs', title: 'Repairs & damage', loadComponent: () => import('./pages/tenant/repairs.component').then((m) => m.TenantRepairsComponent) },
      { path: 'agreement', title: 'Agreement & rules', loadComponent: () => import('./pages/tenant/agreement.component').then((m) => m.TenantAgreementComponent) },
    ],
  },
  {
    path: 'owner',
    loadComponent: () => import('./layouts/owner-layout.component').then((m) => m.OwnerLayoutComponent),
    children: [
      { path: '', title: 'Owner dashboard', loadComponent: () => import('./pages/owner/dashboard.component').then((m) => m.OwnerDashboardComponent) },
      { path: 'units', title: 'Units & floors', loadComponent: () => import('./pages/owner/units.component').then((m) => m.OwnerUnitsComponent) },
      { path: 'applications', title: 'Applications', loadComponent: () => import('./pages/owner/applications.component').then((m) => m.OwnerApplicationsComponent) },
      { path: 'rent', title: 'Rent & bills', loadComponent: () => import('./pages/owner/rent.component').then((m) => m.OwnerRentComponent) },
      { path: 'damage', title: 'Damage requests', loadComponent: () => import('./pages/owner/damage.component').then((m) => m.OwnerDamageComponent) },
      { path: 'agreements', title: 'Agreements & rules', loadComponent: () => import('./pages/owner/agreements.component').then((m) => m.OwnerAgreementsComponent) },
    ],
  },
  { path: '**', redirectTo: '' },
];
