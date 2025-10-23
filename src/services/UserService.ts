import { User, IUser } from '@/models/User';
import { hashPassword } from '@/lib/password';
import { generateGUID } from '@/utils/guid';
import { dbConnect , isDbConnected } from '@/lib/dbConnect';
import { NextResponse } from 'next/server';

export interface CreateUserDTO {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  numberOfLicenses: number;
  userType: 'Admin' | 'User';
}

export interface UpdateUserDTO {
  firstName?: string;
  lastName?: string;
  numberOfLicenses?: number;
  userType?: 'Admin' | 'User';
  isActive?: boolean;
}

export class UserService {
  static async createUser(userData: CreateUserDTO): Promise<IUser> {
    await dbConnect();
    
    const passwordHash = await hashPassword(userData.password);
    const licenseKey = generateGUID();

    const user = new User({
      ...userData,
      passwordHash,
      licenseKey,
      availableLicenses: userData.numberOfLicenses,
    });

    return await user.save();
  }

  static async updateUser(id: string, updateData: UpdateUserDTO): Promise<IUser | null> {
    await dbConnect();
    return User.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );
  }

  static async deleteUser(id: string): Promise<boolean> {
    await dbConnect();
    const result = await User.findByIdAndDelete(id);
    return !!result;
  }

  static async getUsers(page: number = 1, limit: number = 10): Promise<{
    users: IUser[];
    total: number;
  }> {
    await dbConnect();

    const skip = (page - 1) * limit;
    
    const [users, total] = await Promise.all([
      User.find()
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .select('-passwordHash'),
      User.countDocuments()
    ]);

    return { users, total };
  }

  static async getUserById(id: string): Promise<IUser | null> {
    await dbConnect();
    return User.findById(id).select('-passwordHash');
  }

  static async toggleUserActive(id: string): Promise<IUser | null> {
    await dbConnect();
    const user = await User.findById(id);
    if (!user) return null;

    user.isActive = !user.isActive;
    return await user.save();
  }
}
