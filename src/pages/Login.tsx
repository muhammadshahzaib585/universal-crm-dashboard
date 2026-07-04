import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardFooter } from '../components/ui/Card';
import { Lock, Mail } from 'lucide-react';

export function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-14 w-14 bg-primary-600 text-white rounded-xl flex items-center justify-center font-bold text-3xl shadow-lg shadow-primary-200">
            U
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-slate-900 tracking-tight">
            Universal CRM
          </h2>
          <p className="mt-2 text-sm text-slate-600 font-medium">
            Sign in to your account
          </p>
        </div>
        
        <Card className="border border-slate-100 shadow-xl shadow-slate-200/50 rounded-2xl">
          <form onSubmit={handleLogin}>
            <CardContent className="pt-8 space-y-6 px-8">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700">Email Address</label>
                <Input 
                  type="email" 
                  required 
                  placeholder="name@company.com" 
                  icon={<Mail className="h-4 w-4" />} 
                  className="bg-slate-50/50 h-11"
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-slate-700">Password</label>
                  <Link to="/forgot-password" className="text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors">
                    Forgot password?
                  </Link>
                </div>
                <Input 
                  type="password" 
                  required 
                  placeholder="••••••••" 
                  icon={<Lock className="h-4 w-4" />} 
                  className="bg-slate-50/50 h-11"
                />
              </div>
              <div className="flex items-center pt-2">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded cursor-pointer"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600 cursor-pointer font-medium">
                  Remember me for 30 days
                </label>
              </div>
            </CardContent>
            <CardFooter className="px-8 pb-8 pt-4">
              <Button type="submit" className="w-full text-base py-3 h-auto shadow-md shadow-primary-600/20 font-semibold" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign in'}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
