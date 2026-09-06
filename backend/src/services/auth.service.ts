



import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/user.model';
import { SignupInput, LoginInput } from '../schemas/auth.schema';
import AppError from '../utils/AppError';
import config from '../config';

const signToken = (id: string) => {
  return jwt.sign({ id }, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn,
  });
};

export const signupUser = async (input: SignupInput) => {
  const existingUser = await User.findOne({ email: input.email });
  if (existingUser) {
    throw new AppError('A user with this email already exists.', 400);
  }

  // Create the profile sub-document
  const profile = {
    name: input.name,
    email: input.email,
    headline: input.role === 'Student' ? 'Eager student ready to connect!' : 'Experienced Professional',
    profilePicture: '',
  };

  const user = await User.create({
    name: input.name,
    email: input.email,
    password: input.password,
    role: input.role,
    profilePhotoUrl: '',
    profile: profile,
  });

  // This will remove the password from the user object sent back to the client
  (user as any).password = undefined;

  const token = signToken(user._id.toString());

  return { user, token };
};

export const loginUser = async (input: LoginInput) => {
  const user = await User.findOne({ email: input.email }).select('+password');

  if (!user || !(await user.correctPassword(input.password, user.password))) {
    throw new AppError('Incorrect email or password', 401);
  }

  // This will remove the password from the user object sent back to the client
  (user as any).password = undefined;

  const token = signToken(user._id.toString());

  return { user, token };
};