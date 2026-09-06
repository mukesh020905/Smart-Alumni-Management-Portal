import { Schema, model, Document, Types } from 'mongoose';
import bcrypt from 'bcryptjs';
import { UserRole, UserStatus } from '../types';

// Sub-schemas for profile
const SocialLinksSchema = new Schema({
  linkedin: { type: String, default: '' },
  github: { type: String, default: '' },
  portfolio: { type: String, default: '' },
}, { _id: false });

const ExperienceSchema = new Schema({
  id: { type: String, required: true },
  role: { type: String, required: true },
  company: { type: String, required: true },
  duration: { type: String, required: true },
  description: { type: String, default: '' },
}, { _id: false });

const EducationSchema = new Schema({
  id: { type: String, required: true },
  institution: { type: String, required: true },
  degree: { type: String, required: true },
  duration: { type: String, required: true },
}, { _id: false });

const ProjectSchema = new Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String, default: '' },
    link: { type: String, default: '' },
}, { _id: false });

const CertificationSchema = new Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    issuingOrganization: { type: String, required: true },
    date: { type: String, required: true },
}, { _id: false });

const UserProfileSchema = new Schema({
  name: { type: String, required: true },
  headline: { type: String, default: '' },
  email: { type: String, required: true },
  profilePicture: { type: String, default: null },
  socialLinks: { type: SocialLinksSchema, default: {} },
  experience: { type: [ExperienceSchema], default: [] },
  education: { type: [EducationSchema], default: [] },
  projects: { type: [ProjectSchema], default: [] },
  certifications: { type: [CertificationSchema], default: [] },
  skills: { type: [String], default: [] },
  otherInfo: { type: String, default: '' },
  isMentor: { type: Boolean, default: false },
  department: String,
  designation: String,
  currentProjects: [String],
}, { _id: false });

// Main User Schema
const UserSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
    select: false, // Don't return password by default
  },
  role: {
    type: String,
    enum: Object.values(UserRole),
    default: UserRole.Student,
  },
  status: {
    type: String,
    enum: Object.values(UserStatus),
    default: UserStatus.Active,
  },
  profilePhotoUrl: {
      type: String,
      default: ''
  },
  profile: {
    type: UserProfileSchema,
    required: true,
  },
}, { timestamps: true });


// --- Mongoose Hooks (Middleware) ---
// Hash password before saving
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// --- Mongoose Methods ---
// Method to check password validity
UserSchema.methods.correctPassword = async function (
  candidatePassword: string,
  userPassword: string
) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

export interface IUser extends Document {
    _id: Types.ObjectId | string;
    name: string;
    email: string;
    password: string;
    role: UserRole;
    status: UserStatus;
    profilePhotoUrl?: string;
    profile: any; // Using 'any' for simplicity, corresponds to UserProfile
    correctPassword(candidate: string, actual: string): Promise<boolean>;
}

const User = model<IUser>('User', UserSchema);

export default User;