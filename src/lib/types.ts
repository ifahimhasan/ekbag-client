export const BLOOD_GROUPS = ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'] as const;
export const STATUSES = ['pending', 'inprogress', 'done', 'canceled'] as const;

export type BloodGroup = (typeof BLOOD_GROUPS)[number];
export type Status = (typeof STATUSES)[number];
export type Role = 'donor' | 'volunteer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  image: string | null;
  bloodGroup: BloodGroup;
  district: string;
  upazila: string;
  role: Role;
  status: 'active' | 'blocked';
}

export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

/** A request as anyone can see it */
export interface RequestCard {
  id: string;
  recipientName: string;
  district: string;
  upazila: string;
  bloodGroup: BloodGroup;
  donationDate: string;
  donationTime: string;
  status: Status;
}

/** A request in a dashboard table */
export interface RequestRow extends RequestCard {
  donor: { name: string; email: string | null } | null;
}

export interface RequestDetails extends RequestRow {
  hospital: string;
  address: string;
  message: string;
  requesterName: string;
  requesterEmail: string;
  isMine: boolean;
  isDonor: boolean;
  canManage: boolean;
}

export type OpenRequests = Page<RequestCard> & { districts: string[] };
export type RequestRows = Page<RequestRow> & { counts: Record<'all' | Status, number> };
export type UserRows = Page<User> & { counts: Record<'all' | User['status'], number> };

export interface Donor {
  id: string;
  name: string;
  image: string | null;
  bloodGroup: BloodGroup;
  district: string;
  upazila: string;
}

export interface Funding {
  id: string;
  name: string;
  amount: number;
  createdAt: string;
}
export type Fundings = Page<Funding> & { totalAmount: number };

export interface Bucket {
  from: string;
  count: number;
}

export interface Stats {
  donors: number;
  totalFunding: number;
  requests: number;
  byStatus: Record<Status, number>;
  chart: Record<'daily' | 'weekly' | 'monthly', Bucket[]>;
}
