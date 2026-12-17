export interface UserListDetails {
  id: string;
  fullName: string;
  email: string | null;
  phoneNumber: string | null;
  gender: string;
  role: string;
  isActive: boolean;
  isLocked: boolean;
  phoneNumberConfirmed: boolean;
  createdAt: string;
  createdById: string | null;
  createdByName: string | null;
  updatedAt: string | null;
  updatedById: string | null;
  updatedByName: string | null;
}
