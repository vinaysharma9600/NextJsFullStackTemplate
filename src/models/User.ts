import mongoose, { Schema, Document, Model } from 'mongoose';

export type UserType = 'Admin' | 'User';
export type LicenseStatus = 'active' | 'expired' | 'revoked';

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  licenseKey: string;
  licenseStatus: LicenseStatus;
  userType: UserType;
  numberOfLicenses: number;
  availableLicenses: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
   resetPasswordToken?: string;
  resetPasswordExpires?: Date;
}

const UserSchema = new Schema<IUser>(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    licenseKey: { type: String, required: true, unique: true },
    licenseStatus: { 
      type: String, 
      enum: ['active', 'expired', 'revoked'], 
      default: 'active' 
    },
    userType: { 
      type: String, 
      enum: ['Admin', 'User'], 
      default: 'User' 
    },
    numberOfLicenses: { type: Number, required: true },
    availableLicenses: { type: Number, required: true },
    isActive: { type: Boolean, default: true },
    resetPasswordToken: String,
    resetPasswordExpires: Date,
  },
  { timestamps: true }
);

export const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);