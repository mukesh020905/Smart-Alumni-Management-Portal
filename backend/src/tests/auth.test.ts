// FIX: Import jest globals to resolve typescript errors.
import { describe, it, expect, beforeEach } from '@jest/globals';
import request from 'supertest';
import app from '../index'; // Assuming your express app is exported from index
import User from '../models/user.model';
import { UserRole } from '../../types';

describe('Auth Routes', () => {
  const userData = {
    name: 'Test User',
    email: 'test@example.com',
    password: 'password123',
    role: UserRole.Student,
  };

  describe('POST /api/auth/signup', () => {
    it('should create a new user and return a token', async () => {
      const res = await request(app)
        .post('/api/auth/signup')
        .send(userData);
      
      expect(res.statusCode).toEqual(201);
      expect(res.body).toHaveProperty('token');
      expect(res.body.data.user.email).toBe(userData.email);

      // Check that password is not returned
      expect(res.body.data.user.password).toBeUndefined();
    });

    it('should not allow duplicate emails', async () => {
      await request(app).post('/api/auth/signup').send(userData); // First user
      const res = await request(app).post('/api/auth/signup').send(userData); // Second user with same email
      
      expect(res.statusCode).toEqual(400);
      expect(res.body.message).toContain('A user with this email already exists');
    });
  });

  describe('POST /api/auth/login', () => {
    beforeEach(async () => {
        // Create user to login with
        await request(app).post('/api/auth/signup').send(userData);
    });

    it('should login an existing user and return a token', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: userData.email,
          password: userData.password,
        });

      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('token');
      expect(res.body.data.user.email).toBe(userData.email);
    });

    it('should fail with incorrect password', async () => {
        const res = await request(app)
          .post('/api/auth/login')
          .send({
            email: userData.email,
            password: 'wrongpassword',
          });
  
        expect(res.statusCode).toEqual(401);
        expect(res.body.message).toBe('Incorrect email or password');
    });
  });
});