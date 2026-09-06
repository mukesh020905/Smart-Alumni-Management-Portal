import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

const Icon = ({ name, ...props }: { name: string, [key: string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

const AuthPage: React.FC = () => {
  const navigate = useNavigate();
  const isAdminRoute = window.location.pathname.startsWith('/admin');
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(isAdminRoute ? UserRole.Admin : UserRole.Student);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, signup } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    // Simulate network delay
    setTimeout(async () => {
      try {
        if (isLogin) {
          await login(email, password, navigate);
        } else {
          if (!name) {
            throw new Error("Full name is required for sign up.");
          }
          await signup(name, email, password, role, navigate);
        }
      } catch (err: any) {
        setError(err.message || 'An error occurred.');
      } finally {
        setLoading(false);
      }
    }, 500);
  };

  const baseInputStyle = "block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 sm:text-sm";


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 flex flex-col justify-center items-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
         <div className="flex justify-center items-center space-x-2">
            <svg className="h-10 w-10 text-primary-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422A12.083 12.083 0 0112 21a12.083 12.083 0 01-6.16-10.422L12 14z" />
            </svg>
            <h2 className="text-center text-3xl font-extrabold text-gray-900">
              {isAdminRoute ? 'Admin Portal' : 'AlumniConnect'}
            </h2>
        </div>
        <h2 className="mt-6 text-center text-2xl font-bold text-gray-800">
          {isLogin ? `Sign in to your ${isAdminRoute ? 'admin' : ''} account` : `Create a new ${isAdminRoute ? 'admin' : ''} account`}
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-2xl sm:rounded-xl sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {!isLogin && (
              <>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <div className="mt-1 relative">
                     <Icon name="User" className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 text-gray-400 transform -translate-y-1/2" />
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`${baseInputStyle} pl-10`}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-gray-700">
                    Role
                  </label>
                  <div className="mt-1 relative">
                    <Icon name="Briefcase" className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 text-gray-400 transform -translate-y-1/2" />
                    {isAdminRoute ? (
                        <input
                            type="text"
                            value="Admin"
                            disabled
                            className={`${baseInputStyle} pl-10 bg-gray-100`}
                        />
                    ) : (
                        <>
                            <select
                            id="role"
                            name="role"
                            required
                            value={role}
                            onChange={(e) => setRole(e.target.value as UserRole)}
                            className={`${baseInputStyle} pl-10 appearance-none`}
                            >
                                <option value={UserRole.Student}>Student</option>
                                <option value={UserRole.Alumni}>Alumni</option>
                                <option value={UserRole.Faculty}>Faculty</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                                <Icon name="ChevronDown" className="h-4 w-4" />
                            </div>
                        </>
                    )}
                  </div>
                </div>
              </>
            )}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <div className="mt-1 relative">
                <Icon name="Mail" className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 text-gray-400 transform -translate-y-1/2" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`${baseInputStyle} pl-10`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="mt-1 relative">
                <Icon name="Lock" className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 text-gray-400 transform -translate-y-1/2" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${baseInputStyle} pl-10`}
                />
              </div>
            </div>

            {error && <p className="text-sm text-red-600 text-center">{error}</p>}

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-primary-400 disabled:cursor-not-allowed"
              >
                {loading ? <><Icon name="LoaderCircle" className="animate-spin h-5 w-5 mr-2" /> Processing...</> : (isLogin ? 'Sign in' : 'Sign up')}
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-600">
                  {isLogin ? "Don't have an account?" : 'Already have an account?'}
                </span>
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError('');
                }}
                className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                {isLogin ? 'Create new account' : 'Sign in to existing account'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
