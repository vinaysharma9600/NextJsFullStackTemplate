export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  licenseKey: string;
  numberOfLicenses: number;
  userType: 'Admin' | 'User';
  isActive: boolean;
};

export type UserFormData = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  licenseKey: string;
  numberOfLicenses: number;
  userType: 'admin' | 'user';
  isActive: boolean;
};