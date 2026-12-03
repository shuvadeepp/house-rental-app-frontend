export type UnitStatus = 'available' | 'occupied' | 'not_for_rent';

export interface Unit {
  id: number;
  floor: string;
  code: string;
  name: string;
  description: string;
  areaSqft: number;
  monthlyRent: number;
  securityDeposit: number;
  maintenance: number;
  status: UnitStatus;
  isListed: boolean;
  tenantName?: string;
  agreementEnds?: string;
  photoCount: number;
}

export type ApplicationStatus = 'pending' | 'visit_scheduled' | 'approved' | 'rejected';

export interface Application {
  id: string;
  unitId: number;
  applicantName: string;
  phone: string;
  occupation: string;
  familyMembers: number;
  moveIn: string;
  expectedStay: string;
  status: ApplicationStatus;
  visitAt?: string;
  documents: string[];
  submittedAgo: string;
}

export type BillStatus = 'pending' | 'paid' | 'overdue' | 'paid_from_advance';

export interface Bill {
  id: string;
  unitCode: string;
  tenantName: string;
  month: string;
  rent: number;
  maintenance: number;
  extras: number;
  dueDate: string;
  paidOn?: string;
  method?: string;
  status: BillStatus;
  note?: string;
}

export type DamageStatus = 'submitted' | 'under_review' | 'approved' | 'rejected' | 'in_progress' | 'resolved';
export type Severity = 'major' | 'minor';
export type CostBearer = 'owner' | 'tenant' | 'split';

export interface DamageRequest {
  id: string;
  unitCode: string;
  tenantName: string;
  title: string;
  category: string;
  description: string;
  reportedOn: string;
  status: DamageStatus;
  severity?: Severity;
  costBearer?: CostBearer;
  amount?: number;
  ownerNote?: string;
  timeline: { label: string; detail: string; done: boolean }[];
}

export interface Tenancy {
  unitCode: string;
  tenantName: string;
  startDate: string;
  rent: number;
  maintenance: number;
  advancePaid: number;
  advancePaidOn: string;
  noticeDate?: string;
  moveOutDate?: string;
  agreementVersion: number;
  agreementEnds: string;
}

export interface RulesPage {
  version: number;
  updatedOn: string;
  items: string[];
}
